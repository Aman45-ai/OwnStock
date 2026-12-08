
import User from "../../model/user.model.js";
import { Inventory } from "../../model/shopkeeper.model.js";

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password -refreshToken");

    return res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch users",
    });
  }
};

const getAllShopkeepers = async (req, res) => {
  try {
    const shopkeepers = await User.find({ role: "shopkeeper" }).select(
      "-password -refreshToken"
    );

    return res.status(200).json({
      success: true,
      shopkeepers,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch shopkeepers",
    });
  }
};

const getAllIndividuals = async (req, res) => {
  try {
    const individuals = await User.find({ role: "individual" }).select(
      "-password -refreshToken"
    );

    return res.status(200).json({
      success: true,
      individuals,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch individuals",
    });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalShopkeepers = await User.countDocuments({
      role: "shopkeeper",
    });
    const totalIndividuals = await User.countDocuments({
      role: "individual",
    });
    const totalProducts = await Inventory.countDocuments();

    return res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalShopkeepers,
        totalIndividuals,
        totalProducts,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard statistics",
    });
  }
};

const adminController = {
  getAllUsers,
  getAllShopkeepers,
  getAllIndividuals,
  getDashboardStats,
};

export default adminController;
