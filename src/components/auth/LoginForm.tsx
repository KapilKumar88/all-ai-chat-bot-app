"use client";

import { LoaderPinwheel } from "lucide-react";
import { redirect } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { toast } from "../common/sonner";
import { LoginFormState } from "@/types/server-action/auth.server-actions.types";
import { loginUserServerAction } from "@/server-actions/auth.action";
import { ToastVariation } from "@/lib/enum";

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginFormState, FormData>(
    loginUserServerAction,
    {
      errors: {},
      formValues: {
        email: "",
      },
      message: "",
      success: false,
    }
  );

  const [formErrors, setFormErrors] = useState<{
    email?: string;
    password?: string;
  }>({
    email: undefined,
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
        email:
          Array.isArray(state?.errors?.email) && state.errors.email?.length > 0
            ? state.errors.email[0]
            : undefined,
        password:
          Array.isArray(state?.errors?.password) &&
          state.errors.password?.length > 0
            ? state.errors.password[0]
            : undefined,
      });

      if (state.errors?.general) {
        toast({
          message: state.errors.general as string,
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
    <form action={action} className="space-y-5">
      <div>
        <label className="block text-gray-300 mb-1" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all"
          placeholder="you@example.com"
          required
          name="email"
          defaultValue={state?.formValues?.email ?? ""}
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
          className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all"
          placeholder="••••••••"
          required
          name="password"
          onChange={handleInputChange}
        />
        {formErrors?.password && (
          <p className="text-red-500 text-sm">{formErrors.password}</p>
        )}
      </div>
      <button
        type="submit"
        className="w-full py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold hover:from-cyan-600 hover:to-purple-600 transition-all"
        disabled={pending}
      >
        {pending && <LoaderPinwheel className="mr-2 h-4 w-4 animate-spin" />}
        {!pending && "Login"}
      </button>
    </form>
  );
}
