import { Inventory, Sales } from "../model/shopkeeper.model.js";

const addProduct = async (req, res) => {
  try {
    const {
      productName,
      sku,
      category,
      purchasePrice,
      sellingPrice,
      quantity,
      lowStockThreshold,
      description,
    } = req.body;

    const userId = req.userId;

    if (
      !productName?.trim() ||
      !userId ||
      !sku?.trim() ||
      !category?.trim() ||
      purchasePrice === undefined ||
      purchasePrice === null ||
      quantity === undefined ||
      quantity === null
    ) {
      return res.status(400).json({
        success: false,
        message: "Required fields are missing!",
      });
    }

    const allowedCategories = [
      "Electronics",
      "Accessories",
      "Clothing",
      "Other",
    ];

    if (!allowedCategories.includes(category.trim())) {
      return res.status(400).json({
        success: false,
        message: "Invalid product category!",
      });
    }

    const numericPurchasePrice = Number(purchasePrice);
    const numericQuantity = Number(quantity);

    const numericSellingPrice =
      sellingPrice === undefined || sellingPrice === null || sellingPrice === ""
        ? null
        : Number(sellingPrice);

    const numericLowStockThreshold =
      lowStockThreshold === undefined ||
      lowStockThreshold === null ||
      lowStockThreshold === ""
        ? 5
        : Number(lowStockThreshold);

    if (
      !Number.isFinite(numericPurchasePrice) ||
      numericPurchasePrice < 0 ||
      !Number.isInteger(numericQuantity) ||
      numericQuantity < 0 ||
      (numericSellingPrice !== null &&
        (!Number.isFinite(numericSellingPrice) || numericSellingPrice < 0)) ||
      !Number.isInteger(numericLowStockThreshold) ||
      numericLowStockThreshold < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid price, quantity, or stock threshold!",
      });
    }

    const normalizedSKU = sku.trim().toUpperCase();

    const existingProduct = await Inventory.findOne({
      userId,
      sku: normalizedSKU,
    });

    if (existingProduct) {
      return res.status(409).json({
        success: false,
        message: "Product with this SKU already exists!",
      });
    }

    const inventoryData = {
      userId,
      productName: productName.trim(),
      sku: normalizedSKU,
      category: category.trim(),
      purchasePrice: numericPurchasePrice,
      sellingPrice: numericSellingPrice,
      quantity: numericQuantity,
      lowStockThreshold: numericLowStockThreshold,
      description: description?.trim() || "",
    };

    const newInventory = await Inventory.create(inventoryData);

    return res.status(201).json({
      success: true,
      message: "Inventory added successfully!",
      newInventory,
    });
  } catch (error) {
    console.error("Add Product Error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Product with this SKU already exists!",
      });
    }

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error!",
    });
  }
};

const getProduct = async (req, res) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated!",
      });
    }

    const products = await Inventory.find({ userId });

    if (products.length === 0) {
      return res.status(200).json({
        success: true,
        products: [],
        message: "No products found. Please add one!",
      });
    }

    return res.status(200).json({
      success: true,
      products,
      message: "Products fetched successfully!",
    });
  } catch (error) {
    console.error("Get Products Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch products",
    });
  }
};

const createSale = async (req, res) => {
  try {
    const userId = req.userId;
    const { items, paymentMethod } = req.body;

    if (!items || !items.length) {
      return res.status(400).json({
        success: false,
        message: "Please add at least one product",
      });
    }

    if (!["Cash", "UPI", "Card", "Other"].includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method",
      });
    }

    const saleItems = [];
    let totalAmount = 0;

    for (const item of items) {
      const { productId, quantity, unitPrice } = item;

      if (
        !mongoose.Types.ObjectId.isValid(productId) ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        !Number.isFinite(unitPrice) ||
        unitPrice < 0
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid product details",
        });
      }

      const product = await Inventory.findOne({
        _id: productId,
        userId,
      });

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      if (product.quantity < quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.productName}`,
        });
      }

      product.quantity -= quantity;
      await product.save();

      const lineTotal = quantity * unitPrice;
      totalAmount += lineTotal;

      saleItems.push({
        productId: product._id,
        productName: product.productName,
        sku: product.sku,
        quantity,
        unitPrice,
        unitCost: product.purchasePrice,
        lineTotal,
      });
    }

    const sale = await Sales.create({
      userId,
      items: saleItems,
      totalAmount,
      paymentMethod,
    });

    return res.status(201).json({
      success: true,
      message: "Sale created successfully",
      sale,
    });
  } catch (error) {
    console.error("Create Sale Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create sale",
    });
  }
};


const getSale = async (req, res) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated!",
      });
    }

    const sales = await Sales.find({ userId });

    if (sales.length === 0) {
      return res.status(200).json({
        success: true,
        sales: [],
        message: "No sales found. Create your first sale!",
      });
    }

    return res.status(200).json({
      success: true,
      sales,
      message: "Sales fetched successfully!",
    });

  } catch (error) {
    console.error("Get Sales Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch sales",
    });
  }
};



export default {
  addProduct,
  getProduct,
  createSale,
  getSale
};
