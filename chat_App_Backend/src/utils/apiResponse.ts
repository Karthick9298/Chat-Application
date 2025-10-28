import { ApiResponse } from "../types/apiResponce";

export const successResponse = <T>(message: string, data?: T): ApiResponse<T> => ({
  success: true,
  message,
  data,
});

export const errorResponse = (message: string, error?: any): ApiResponse<null> => ({
  success: false,
  message,
  error,
});

