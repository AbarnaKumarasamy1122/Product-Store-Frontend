import api from "./apiConfig";

class AuthAPI {
  // Register new user
  async register(userData) {
    try {
      const response = await api.post("/auth/register", userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Registration failed" };
    }
  }

  // Login user
  async login(credentials) {
    try {
      const response = await api.post("/auth/login", credentials);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Login failed" };
    }
  }

  // Get user profile
  async getProfile() {
    try {
      const response = await api.get("/auth/profile");
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Failed to fetch profile" };
    }
  }

  // Verify token
  async verifyToken() {
    try {
      const response = await api.get("/auth/verify");
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Token verification failed" };
    }
  }

  // Logout (client-side only)
  logout() {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
  }
}

export default new AuthAPI();
