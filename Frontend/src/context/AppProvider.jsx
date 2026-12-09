import React, { useState } from "react";
import { AppContext } from "./AppContext";

const AppProvider = ({ children }) => {
  const [documents, setDocuments] = useState([]);
  const [products, setProducts] = useState([]);
  const [insurance, setInsurance] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [sales, setSales] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || null
  );

  const [accessToken, setAccessToken] = useState(
    localStorage.getItem("accessToken") || null
  );

  return (
    <AppContext.Provider
      value={{
        documents,
        setDocuments,
        products,
        setProducts,
        insurance,
        setInsurance,
        inventory,
        setInventory,
        sales,
        setSales,
        currentUser,
        setCurrentUser,
        accessToken,
        setAccessToken,
        isLoggedIn,
        setIsLoggedIn
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;