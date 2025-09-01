"use server";
import "server-only";

import { signIn, signOut } from "@/auth";
import {
  loginSchema,
  registerSchema,
} from "@/validationsSchemas/auth.validation";

import {
  LoginFormState,
  RegisterFormState,
} from "@/types/server-action/auth.server-actions.types";

export async function registerUserServerAction(
  state: RegisterFormState,
  formData: FormData
): Promise<RegisterFormState> {
  try {
    const getFormPayload = {
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      confirmPassword: String(formData.get("confirmPassword") ?? ""),
    };

    const validatedFields = registerSchema.safeParse({
      fullName: getFormPayload.fullName,
      email: getFormPayload.email,
      password: getFormPayload.password,
      confirmPassword: getFormPayload.confirmPassword,
    });

    if (!validatedFields.success) {
      return {
        ...state,
        errors: validatedFields.error.flatten().fieldErrors,
        formValues: {
          fullName: getFormPayload.fullName,
          email: getFormPayload.email,
        },
        success: false,
        message: "Validation error",
      };
    }

    await signIn("credentialsSignUp", {
      fullName: validatedFields.success ? validatedFields.data.fullName : "",
      email: validatedFields.success ? validatedFields.data.email : "",
      password: validatedFields.success ? validatedFields.data.password : "",
      redirect: false,
    });

    return {
      success: true,
      message: "Registered successfully",
    };
  } catch (error) {
    return {
      ...state,
      errors: {
        general:
          typeof error === "object" && error && "message" in error
            ? (error as Error).message
            : "Something went wrong. Please try again",
      },
      success: false,
      message: "Server error",
    };
  }
}

export async function loginUserServerAction(
  state: LoginFormState,
  formData: FormData
): Promise<LoginFormState> {
  try {
    const getFormPayload = {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    };

    const validatedFields = loginSchema.safeParse({
      email: getFormPayload.email,
      password: getFormPayload.password,
    });

    if (!validatedFields.success) {
      return {
        ...state,
        errors: validatedFields.error.flatten().fieldErrors,
        formValues: {
          email: getFormPayload.email,
        },
        success: false,
        message: "Validation error",
      };
    }

    await signIn("credentials", {
      email: validatedFields.success ? validatedFields.data.email : "",
      password: validatedFields.success ? validatedFields.data.password : "",
      redirect: false,
    });

    return {
      success: true,
      message: "Login successful",
    };
  } catch (error) {
    let errorMsg = "Something went wrong. Please try again";
    if (typeof error === "object" && error && "type" in error) {
      // @ts-ignore
      if (error.cause?.err instanceof Error) {
        // @ts-ignore
        errorMsg = error.cause.err.message;
      }
      // @ts-ignore
      if (error.type == "CredentialsSignin") {
        errorMsg = "Invalid credentials";
      }
    }

    return {
      ...state,
      errors: {
        general: errorMsg,
      },
      success: false,
      message: "Server error",
    };
  }
}

export async function signoutServerAction(redirectTo?: string) {
  await signOut({
    redirect: true,
    redirectTo: redirectTo ?? "/login",
  });
}
