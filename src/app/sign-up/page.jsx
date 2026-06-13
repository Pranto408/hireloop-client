"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";

import EnvelopeIcon from "@gravity-ui/icons/Envelope";
import LockIcon from "@gravity-ui/icons/Lock";
import EyeIcon from "@gravity-ui/icons/Eye";
import EyeSlashIcon from "@gravity-ui/icons/EyeSlash";
import PersonPlusIcon from "@gravity-ui/icons/PersonPlus";
import CircleCheckFillIcon from "@gravity-ui/icons/CircleCheckFill";
import CircleXmarkFillIcon from "@gravity-ui/icons/CircleXmarkFill";

import { authClient } from "@/lib/auth-client";

export default function SignUpPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState(null);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    return newErrors;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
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
      await authClient.signUp.email({
        name: form.name,
        email: form.email,
        password: form.password,
      });

      setStatus("success");
      setMessage("Account created! Redirecting…");

      setTimeout(() => {
        window.location.href = "/";
      }, 2000);
    } catch (err) {
      setStatus("error");
      setMessage(err?.message || "Something went wrong. Please try again.");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="min-h-screen bg-[#0C0C0F] flex items-center justify-center px-4 py-12">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[#6C63FF]/10 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#3B6EFF]/8 blur-[100px]" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="bg-[#141418] border border-white/8 rounded-2xl p-8 shadow-2xl shadow-black/40">
          {/* Header */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 rounded-2xl bg-[#6C63FF]/15 border border-[#6C63FF]/30 flex items-center justify-center mb-4">
              <PersonPlusIcon
                width={22}
                height={22}
                className="text-[#7C6FF7]"
              />
            </div>

            <h1 className="text-2xl font-bold text-white">
              Create your account
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Join HireLoop and find your next role
            </p>
          </div>

          {/* Success / Error */}
          {status === "success" && (
            <div className="flex items-start gap-3 bg-green-500/10 border border-green-500/25 rounded-xl px-4 py-3 mb-6">
              <CircleCheckFillIcon className="text-green-400 mt-0.5" />
              <p className="text-sm text-green-400">{message}</p>
            </div>
          )}

          {status === "error" && (
            <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-3 mb-6">
              <CircleXmarkFillIcon className="text-red-400 mt-0.5" />
              <p className="text-sm text-red-400">{message}</p>
            </div>
          )}

          {/* FORM */}
          <div className="flex flex-col gap-4">
            {/* NAME */}
            <div>
              <label className="text-xs text-gray-400 uppercase">
                Full Name
              </label>

              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
                  <PersonPlusIcon width={15} height={15} />
                </div>

                <input
                  type="text"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange("name")}
                  className={`w-full bg-[#1C1C22] border ${
                    errors.name
                      ? "border-red-500/60"
                      : "border-white/8 focus:border-[#6C63FF]/60"
                  } rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition-colors`}
                />
              </div>

              {errors.name && (
                <p className="text-xs text-red-400 mt-1">{errors.name}</p>
              )}
            </div>

            {/* EMAIL */}
            <div>
              <label className="text-xs text-gray-400 uppercase">Email</label>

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
                  } rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition-colors`}
                />
              </div>

              {errors.email && (
                <p className="text-xs text-red-400 mt-1">{errors.email}</p>
              )}
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-xs text-gray-400 uppercase">
                Password
              </label>

              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
                  <LockIcon width={15} height={15} />
                </div>

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Minimum 8 characters"
                  value={form.password}
                  onChange={handleChange("password")}
                  onKeyDown={handleKeyDown}
                  className={`w-full bg-[#1C1C22] border ${
                    errors.password
                      ? "border-red-500/60"
                      : "border-white/8 focus:border-[#6C63FF]/60"
                  } rounded-xl pl-10 pr-10 py-3 text-sm text-white placeholder-gray-600 outline-none transition-colors`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
                </button>
              </div>

              {errors.password && (
                <p className="text-xs text-red-400 mt-1">{errors.password}</p>
              )}
            </div>

            {/* SUBMIT */}
            <Button
              onPress={handleSubmit}
              isLoading={status === "loading"}
              className="w-full bg-[#6C63FF] text-white rounded-xl py-3"
            >
              Create Account
            </Button>
          </div>

          {/* FOOTER */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link href="/sign-in" className="text-[#7C6FF7]">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
