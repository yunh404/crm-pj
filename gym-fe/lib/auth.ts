import { LoginRequest, LoginResponse, User } from "../types";
import api from "./api";

export const authApi = {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>("/auth/login", data);
    return response.data;
  },

  // 토큰 저장
  saveToken(token: string) {
    if (typeof window !== "undefined") {
      localStorage.setItem("token", token);
    }
  },

  // 사용자 정보 저장
  saveUser(user: User) {
    if (typeof window !== "undefined") {
      localStorage.setItem("user", JSON.stringify(user));
    }
  },

  // 토큰 가져오기
  getToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem("token");
    }
    return null;
  },

  // 사용자 정보 가져오기
  getUser(): User | null {
    if (typeof window !== "undefined") {
      const user = localStorage.getItem("user");
      localStorage.getItem("user");
      return user ? JSON.parse(user) : null;
    }
    return null;
  },

  // 로그아웃
  logout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  },
};
