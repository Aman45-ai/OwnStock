import React, { useState, useEffect } from "react";
import { AppContext } from "./AppContext";
import individualServices from "../services/individual.services";

const AppProvider = ({ children }) => {
  const [documents, setDocuments] = useState([]);
  const [products, setProducts] = useState([]);
  const [insurance, setInsurance] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [sales, setSales] = useState([]);

  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || null
  );

  const [accessToken, setAccessToken] = useState(
    localStorage.getItem("accessToken") || null
  );

  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(accessToken));

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await individualServices.getProductsApi();
        setProducts(response.data.products);
      } catch (error) {
        console.log("Error fetching products:", error);
      }
    };

    if (accessToken) {
      fetchProducts();
    }
  }, [accessToken]);

  return (
    <AppContext.Provider
      value={{
        documents, setDocuments,
        products, setProducts,
        insurance, setInsurance,
        inventory, setInventory,
        sales, setSales,
        currentUser, setCurrentUser,
        accessToken, setAccessToken,
        isLoggedIn, setIsLoggedIn,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;