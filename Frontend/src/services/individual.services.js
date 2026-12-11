import api from "./api";

const addProductApi = (data) => {
  return api.post("/api/individual/products", data);
};

const getProductsApi = (data) => {
  return api.get("/api/individual/products", data);
};

const addDocumentApi = (data) => {
  return api.post("/api/individual/documents", data);
};

const getDocumentsApi = (data) => {
  return api.get("/api/individual/documents", data);
};

const addInsuranceApi = (data) => {
  return api.post("/api/individual/insurances", data);
};

const getInsuranceApi = (data) => {
  return api.get("/api/individual/insurances", data);
};

export default {
  addProductApi,
  getProductsApi,
  addDocumentApi,
  getDocumentsApi,
  addInsuranceApi,
  getInsuranceApi,
};
