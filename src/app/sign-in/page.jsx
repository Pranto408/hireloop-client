
"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";

// Gravity UI icons
import EnvelopeIcon from "@gravity-ui/icons/Envelope";
import LockIcon from "@gravity-ui/icons/Lock";
import EyeIcon from "@gravity-ui/icons/Eye";
import EyeSlashIcon from "@gravity-ui/icons/EyeSlash";
import CircleCheckFillIcon from "@gravity-ui/icons/CircleCheckFill";
import CircleXmarkFillIcon from "@gravity-ui/icons/CircleXmarkFill";
import TriangleExclamationIcon from "@gravity-ui/icons/TriangleExclamation";
import ArrowRightIcon from "@gravity-ui/icons/ArrowRight";
import PersonIcon from "@gravity-ui/icons/Person";

import { authClient } from "@/lib/auth-client";

export default function SignInPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState(null);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    }

    return newErrors;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const handleSubmit = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const { data, error } = await authClient.signIn.email({
        email: form.email,
        password: form.password,
      });

      if (error) {
        setStatus("error");
        setMessage(
          error.message || "Invalid email or password. Please try again.",
        );
        return;
      }

      if (!data?.user) {
        setStatus("error");
        setMessage("Invalid email or password. Please try again.");
        return;
      }

      setStatus("success");
      setMessage("Signed in successfully! Redirecting…");
      setTimeout(() => {
        window.location.href = "/";
      }, 1500);
    } catch (err) {
      setStatus("error");
      setMessage(err?.message || "Something went wrong. Please try again.");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="min-h-screen bg-[#0C0C0F] flex items-center justify-center px-4 py-12">
      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-[#3B6EFF]/10 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#6C63FF]/8 blur-[100px]" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="bg-[#141418] border border-white/8 rounded-2xl p-8 shadow-2xl shadow-black/40">
          {/* Header */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 rounded-2xl bg-[#6C63FF]/15 border border-[#6C63FF]/30 flex items-center justify-center mb-4">
              <PersonIcon width={22} height={22} className="text-[#7C6FF7]" />
            </div>

            <h1 className="text-2xl font-bold text-white tracking-tight">
              Welcome back
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Sign in to your account
            </p>
          </div>

          {/* Success Message */}
          {status === "success" && (
            <div className="flex items-start gap-3 bg-green-500/10 border border-green-500/25 rounded-xl px-4 py-3 mb-6">
              <CircleCheckFillIcon
                width={18}
                height={18}
                className="text-green-400 shrink-0 mt-0.5"
              />
              <p className="text-sm text-green-400">{message}</p>
            </div>
          )}

          {/* Error Message */}
          {status === "error" && (
            <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-3 mb-6">
              <CircleXmarkFillIcon
                width={18}
                height={18}
                className="text-red-400 shrink-0 mt-0.5"
              />
              <p className="text-sm text-red-400">{message}</p>
            </div>
          )}

          {/* Form */}
          <div className="flex flex-col gap-4">
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                Email
              </label>

              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
                  <EnvelopeIcon width={15} height={15} />
                </div>

                <input
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange("email")}
                  onKeyDown={handleKeyDown}
                  className={`w-full bg-[#1C1C22] border ${
                    errors.email
                      ? "border-red-500/60"
                      : "border-white/8 focus:border-[#6C63FF]/60"
                  } rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition-colors duration-200`}
                />
              </div>

              {errors.email && (
                <p className="flex items-center gap-1.5 text-xs text-red-400">
                  <TriangleExclamationIcon width={12} height={12} />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                Password
              </label>

              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
                  <LockIcon width={15} height={15} />
                </div>

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Your password"
                  value={form.password}
                  onChange={handleChange("password")}
                  onKeyDown={handleKeyDown}
                  className={`w-full bg-[#1C1C22] border ${
                    errors.password
                      ? "border-red-500/60"
                      : "border-white/8 focus:border-[#6C63FF]/60"
                  } rounded-xl pl-10 pr-11 py-3 text-sm text-white placeholder-gray-600 outline-none transition-colors duration-200`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeSlashIcon width={16} height={16} />
                  ) : (
                    <EyeIcon width={16} height={16} />
                  )}
                </button>
              </div>

              {errors.password && (
                <p className="flex items-center gap-1.5 text-xs text-red-400">
                  <TriangleExclamationIcon width={12} height={12} />
                  {errors.password}
                </p>
              )}
            </div>

            {/* Sign In Button */}
            <Button
              onPress={handleSubmit}
              isLoading={status === "loading"}
              className="w-full bg-[#6C63FF] hover:bg-[#7C75FF] text-white font-semibold text-sm rounded-xl py-3 mt-1 transition-all duration-200 shadow-lg shadow-[#6C63FF]/25"
              size="lg"
            >
              {status !== "loading" && (
                <span className="flex items-center gap-2">
                  Sign In
                  <ArrowRightIcon width={15} height={15} />
                </span>
              )}
            </Button>
          </div>

          {/* Sign Up Link */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Don&apos;t have an account?{" "}
            <Link
              href="/sign-up"
              className="text-[#7C6FF7] hover:text-[#9D94FF] font-semibold transition-colors duration-200"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}