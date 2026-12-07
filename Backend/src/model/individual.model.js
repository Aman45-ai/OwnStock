import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },

    productName: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },

    brand: {
      type: String,
      trim: true,
    },

    category: {
      type: String,
      required: [true, "Product categoruserIdy is required"],
      trim: true,
    },

    purchasePrice: {
      type: Number,
      required: [true, "Purchase price is required"],
      min: [0, "Purchase price cannot be negative"],
    },

    purchaseDate: {
      type: Date,
      required: [true, "Purchase date is required"],
    },

    storeSeller: {
      type: String,
      trim: true,
    },

    invoiceNumber: {
      type: String,
      trim: true,
    },

    warrantyStart: {
      type: Date,
    },

    warrantyExpiry: {
      type: Date,
    },

    warrantyProvider: {
      type: String,
      trim: true,
    },

    serialNumber: {
      type: String,
      trim: true,
    },

    modelNumber: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true },
);

const documentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },

    documentName: {
      type: String,
      required: [true, "Document name is required"],
      trim: true,
    },

    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      default: null,
    },

    documentType: {
      type: String,
      required: [true, "Document type is required"],
      enum: {
        values: ["invoice", "warranty", "receipt", "other"],
        message: "Invalid document type",
      },
    },

    fileSize: {
      type: Number,
      min: [0, "File size cannot be negative"],
    },
  },
  { timestamps: true },
);

const insuranceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },

    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: [true, "Product ID is required"],
    },

    insuranceProvider: {
      type: String,
      required: [true, "Insurance provider is required"],
      trim: true,
    },

    policyNumber: {
      type: String,
      required: [true, "Insurance policy number is required"],
      trim: true,
    },

    coverageAmount: {
      type: Number,
      required: [true, "Coverage amount is required"],
      min: [0, "Coverage amount cannot be negative"],
    },

    startDate: {
      type: Date,
      required: [true, "Insurance start date is required"],
    },

    expiryDate: {
      type: Date,
      required: [true, "Insurance expiry date is required"],
    },
  },
  { timestamps: true },
);

export const Product = mongoose.model("Product", productSchema);

export const Document = mongoose.model("Document", documentSchema);

export const Insurance = mongoose.model("Insurance", insuranceSchema);
