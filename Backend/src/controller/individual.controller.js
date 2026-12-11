import { Product, Document, Insurance } from "../model/individual.model.js";

const addProduct = async (req, res) => {
  try {
    const {
      productName,
      brand,
      category,
      purchasePrice,
      purchaseDate,
      storeSeller,
      invoiceNumber,
      warrantyStart,
      warrantyExpiry,
      warrantyProvider,
      serialNumber,
      modelNumber,
    } = req.body;

    const userId = req.userId;

    if (
      !userId ||
      !productName?.trim() ||
      !category?.trim() ||
      purchasePrice === undefined ||
      purchasePrice === null ||
      !purchaseDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all the required fields!",
      });
    }

    const productData = {
      userId,
      productName,
      brand,
      category,
      purchasePrice,
      purchaseDate,
      storeSeller,
      invoiceNumber,
      warrantyStart,
      warrantyExpiry,
      warrantyProvider,
      serialNumber,
      modelNumber,
    };

    const newProduct = await Product.create(productData);

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      product: newProduct,
    });
  } catch (error) {
    console.log("Error in creating the product:", error);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getProduct = async (req, res) => {
  try {
    const userId = req.userId;
    const products = await Product.find({ userId });

    if (products.length !== 0) {
      return res.status(200).send({
        success: true,
        products,
        message: "Products fetched successfully",
      });
    } else {
      return res.status(200).send({
        success: true,
        products: [],
        message: "No Product found. Please add one!",
      });
    }
  } catch (error) {
    console.log("Error in fetching the product", error);
    return res.status(500).send({
      success: false,
      message: "Error in fetching the product!",
    });
  }
};

const getSingleProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.userId;

    const product = await Product.findOne({ userId, _id: productId });

    if (!product) {
      return res.status(404).send({
        success: false,
        message: "No product found",
      });
    }

    return res.status(200).send({
      success: true,
      product,
      message: "Requested product fetched successfully!",
    });
  } catch (error) {
    console.log("Error in fetching the requested product", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid product Id",
      });
    }

    return res.status(500).send({
      success: false,
      message: "Error in fetching the requested product!",
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.userId;

    const product = await Product.findOneAndDelete({ _id: productId, userId });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found!",
      });
    }

    return res.status(200).send({
      success: true,
      product,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.log("Error in deleting the product", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid product Id",
      });
    }
    return res.status(500).send({
      success: false,
      message: "Error in deleting the requested product!",
    });
  }
};

const addDocument = async (req, res) => {
  try {
    const { documentName, documentType, fileSize, productId } = req.body;
    const userId = req.userId;

    if (!userId || !documentName?.trim() || !documentType) {
      return res.status(400).json({
        success: false,
        message: "Please fill all the required fields!",
      });
    }

    if (productId) {
      const product = await Product.findOne({
        _id: productId,
        userId,
      });

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found!",
        });
      }
    }

    const documentData = {
      userId,
      documentName,
      documentType,
      fileSize,
      productId,
    };

    const newDocument = await Document.create(documentData);

    return res.status(201).json({
      success: true,
      message: "Document created successfully",
      document: newDocument,
    });
  } catch (error) {
    console.log("Error in creating the document:", error);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getDocument = async (req, res) => {
  try {
    const userId = req.userId;
    const documents = await Document.find({ userId }).populate(
      "productId",
      "productName",
    );

    if (documents.length !== 0) {
      return res.status(200).send({
        success: true,
        documents,
        message: "Documents fetched successfully",
      });
    } else {
      return res.status(200).send({
        success: true,
        documents: [],
        message: "No document found. Please add one!",
      });
    }
  } catch (error) {
    console.log("Error in fetching the document", error);
    return res.status(500).send({
      success: false,
      message: "Error in fetching the document!",
    });
  }
};

const getSingleDocument = async (req, res) => {
  try {
    const { documentId } = req.params;
    const userId = req.userId;

    const document = await Document.findOne({ userId, _id: documentId });

    if (!document) {
      return res.status(404).send({
        success: false,
        message: "No document found",
      });
    }

    return res.status(200).send({
      success: true,
      document,
      message: "Requested document fetched successfully!",
    });
  } catch (error) {
    console.log("Error in fetching the requested documnet", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid documnet Id",
      });
    }

    return res.status(500).send({
      success: false,
      message: "Error in fetching the requested document!",
    });
  }
};

const deleteDocument = async (req, res) => {
  try {
    const { documentId } = req.params;
    const userId = req.userId;

    const document = await Document.findOneAndDelete({
      _id: documentId,
      userId,
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found!",
      });
    }

    return res.status(200).send({
      success: true,
      document,
      message: "Document deleted successfully",
    });
  } catch (error) {
    console.log("Error in deleting the document", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid document Id",
      });
    }
    return res.status(500).send({
      success: false,
      message: "Error in deleting the requested document!",
    });
  }
};

const addInsurance = async (req, res) => {
  try {
    const {
      productId,
      insuranceProvider,
      policyNumber,
      coverageAmount,
      startDate,
      expiryDate,
    } = req.body;

    const userId = req.userId;

    if (
      !userId ||
      !productId ||
      !insuranceProvider?.trim() ||
      !policyNumber?.trim() ||
      coverageAmount === undefined ||
      coverageAmount === null ||
      !startDate ||
      !expiryDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all the required fields!",
      });
    }

    const product = await Product.findOne({
      _id: productId,
      userId,
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found!",
      });
    }

    const insuranceData = {
      userId,
      productId,
      insuranceProvider,
      policyNumber,
      coverageAmount,
      startDate,
      expiryDate,
    };

    const newInsurance = await Insurance.create(insuranceData);

    return res.status(201).json({
      success: true,
      message: "Insurance policy added successfully",
      insurance: newInsurance,
    });
  } catch (error) {
    console.log("Error in adding insurance:", error);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getInsurance = async (req, res) => {
  try {
    const userId = req.userId;
    const insurances = await Insurance.find({ userId }).populate("productId", "productName");

    if (insurances.length !== 0) {
      return res.status(200).send({
        success: true,
        insurances,
        message: "Insurances fetched successfully",
      });
    } else {
      return res.status(200).send({
        success: true,
        insurances: [],
        message: "No insurance found. Please add one!",
      });
    }
  } catch (error) {
    console.log("Error in fetching the insurance", error);
    return res.status(500).send({
      success: false,
      message: "Error in fetching the insurance!",
    });
  }
};

const getSingleInsurance = async (req, res) => {
  try {
    const { insuranceId } = req.params;
    const userId = req.userId;

    const insurance = await Insurance.findOne({ userId, _id: insuranceId });

    if (!insurance) {
      return res.status(404).send({
        success: false,
        message: "No insurance found",
      });
    }

    return res.status(200).send({
      success: true,
      insurance,
      message: "Requested insurance fetched successfully!",
    });
  } catch (error) {
    console.log("Error in fetching the requested insurance", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid insurance Id",
      });
    }

    return res.status(500).send({
      success: false,
      message: "Error in fetching the requested insurance!",
    });
  }
};

const deleteInsurance = async (req, res) => {
  try {
    const { insuranceId } = req.params;
    const userId = req.userId;

    const insurance = await Insurance.findOneAndDelete({
      _id: insuranceId,
      userId,
    });

    if (!insurance) {
      return res.status(404).json({
        success: false,
        message: "Insurance not found!",
      });
    }

    return res.status(200).send({
      success: true,
      insurance,
      message: "Insurance deleted successfully",
    });
  } catch (error) {
    console.log("Error in deleting the insurance", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid insurance Id",
      });
    }
    return res.status(500).send({
      success: false,
      message: "Error in deleting the requested insurance!",
    });
  }
};

export default {
  addProduct,
  getProduct,
  getSingleProduct,
  deleteProduct,
  addDocument,
  getDocument,
  getSingleDocument,
  deleteDocument,
  addInsurance,
  getInsurance,
  getSingleInsurance,
  deleteInsurance,
};
