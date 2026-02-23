import axios from "axios";
import { API_BASE_URL } from "../config/constants";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
});
