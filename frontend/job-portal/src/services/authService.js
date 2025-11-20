import API from "./api";

export const login = async (email, password) => {
  const res = await API.post("/auth/login", { email, password });
  if (res.data.token) {
    localStorage.setItem("token", res.data.token); // save JWT
    localStorage.setItem("user", JSON.stringify(res.data.user)); // save user info
  }
  return res.data;
};

export const register = async (name, email, password, role) => {
  const res = await API.post("/auth/register", { name, email, password, role });
  return res.data;
};
