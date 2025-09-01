export interface ServerActionInterface {
  message: string;
  success: boolean;
  errors?: Record<string, unknown> | { general?: string };
  formValues?: Record<string, unknown>;
}
