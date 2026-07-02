import { apiRequest } from "./api";

export async function login(email: string, password: string) {
  return apiRequest("/auth/login", "POST", {
    email,
    password,
  });
}