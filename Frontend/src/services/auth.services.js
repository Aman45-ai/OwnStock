import api from "./api";

const signupApi = (data) => {
  return api.post("/api/auth/register", data);
};

const loginApi = (data) => {
    return api.post("/api/auth/login", data)
}

const logoutApi = () => {
    return api.post("/api/auth/logout")
}

export default { signupApi, loginApi, logoutApi };
