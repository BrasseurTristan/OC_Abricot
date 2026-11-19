export type ApiFieldError = {
  field: string;
  message: string;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
};
