"use client";

import { LoaderPinwheel } from "lucide-react";
import { redirect } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { toast } from "../common/sonner";
import { ToastVariation } from "@/lib/enum";
import { RegisterFormState } from "@/types/server-action/auth.server-actions.types";
import { registerUserServerAction } from "@/server-actions/auth.action";

export default function RegisterForm() {
  const [state, action, pending] = useActionState<RegisterFormState, FormData>(
    registerUserServerAction,
    {
      errors: {},
      formValues: {
        fullName: "",
        email: "",
      },
      message: "",
      success: false,
    }
  );

  const [formErrors, setFormErrors] = useState<{
    fullName?: string;
    email?: string;
    confirmPassword?: string;
    password?: string;
  }>({
    fullName: undefined,
    email: undefined,
    confirmPassword: undefined,
    password: undefined,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormErrors({
      ...formErrors,
      [e.target.name]: undefined,
    });
  };

  useEffect(() => {
    if (state?.errors) {
      setFormErrors({
        ...formErrors,
        fullName:
          Array.isArray(state?.errors?.fullName) &&
          state.errors.fullName?.length > 0
            ? state.errors.fullName[0]
            : undefined,
        email:
          Array.isArray(state?.errors?.email) && state.errors.email?.length > 0
            ? state.errors.email[0]
            : undefined,
        confirmPassword:
          Array.isArray(state?.errors?.confirmPassword) &&
          state.errors.confirmPassword?.length > 0
            ? state.errors.confirmPassword[0]
            : undefined,
        password:
          Array.isArray(state?.errors?.password) &&
          state.errors.password?.length > 0
            ? state.errors.password[0]
            : undefined,
      });

      if (state.errors?.general) {
        toast({
          message: state.errors.general,
          variation: ToastVariation.ERROR,
        });
        return;
      }
    }

    if (state?.success) {
      toast({
        message: state.message,
        variation: ToastVariation.SUCCESS,
      });
      redirect("/dashboard");
    }
  }, [state]);

  return (
    <form
      className="space-y-5"
      action={(formData) => {
        action(formData);
      }}
    >
      <div>
        <label className="block text-gray-300 mb-1" htmlFor="name">
          Full Name
        </label>
        <input
          id="name"
          type="text"
          className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all"
          placeholder="Your Name"
          name="fullName"
          autoComplete="false"
          onChange={handleInputChange}
        />
        {formErrors?.fullName && (
          <p className="text-red-500 text-sm">{formErrors.fullName}</p>
        )}
      </div>
      <div>
        <label className="block text-gray-300 mb-1" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="false"
          className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all"
          placeholder="you@example.com"
          name="email"
          onChange={handleInputChange}
        />
        {formErrors?.email && (
          <p className="text-red-500 text-sm">{formErrors?.email}</p>
        )}
      </div>
      <div>
        <label className="block text-gray-300 mb-1" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          type="password"
          name="password"
          className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all"
          placeholder="••••••••"
          onChange={handleInputChange}
        />
        {formErrors?.password && (
          <p className="text-red-500 text-sm">{formErrors.password}</p>
        )}
      </div>
      <div>
        <label className="block text-gray-300 mb-1" htmlFor="password">
          Confirm Password
        </label>
        <input
          id="confirmPassword"
          type="password"
          className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all"
          placeholder="••••••••"
          name="confirmPassword"
          onChange={handleInputChange}
        />
        {formErrors?.confirmPassword && (
          <p className="text-red-500 text-sm">{formErrors.confirmPassword}</p>
        )}
      </div>
      <button
        type="submit"
        className="w-full py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold hover:from-cyan-600 hover:to-purple-600 transition-all"
        disabled={pending}
      >
        {pending && <LoaderPinwheel className="mr-2 h-4 w-4 animate-spin" />}
        {!pending && "Register"}
      </button>
    </form>
  );
}
