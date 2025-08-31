"use client";

import { LoaderPinwheel } from "lucide-react";
import { redirect } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { toast } from "../common/sonner";
import { ToastVariation } from "@/lib/enum";
import { RegisterFormState } from "@/types/server-action/auth.server-actions.types";
import { registerUserServerAction } from "@/server-actions/auth.action";

export default function RegisterForm() {


  return (
    <form
      className="space-y-5"
     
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
        />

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
        />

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
        />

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
        />
       
      </div>
      <button
        type="submit"
        className="w-full py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold hover:from-cyan-600 hover:to-purple-600 transition-all"
      >
        Register
      </button>
    </form>
  );
}
