"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";

export default function AuthPage() {
  // local state only for UI (your own submit handlers can be added later)
  const [showPwdIn, setShowPwdIn] = useState(false);
  const [showPwdUp, setShowPwdUp] = useState(false);

  const googleAuth = () => signIn("google", { callbackUrl: "/" }); // change to your post-login url

  return (
    <main className="mx-auto max-w-[1320px] px-6 py-10 overflow-x-auto">
      {/* top right back link */}
      <div className="mb-6 flex justify-end">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[13px] text-gray-600 hover:text-gray-800"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-[14px] w-[14px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Back to the website
        </Link>
      </div>

      {/* FORCE SAME ROW: left form | 1px divider | right form */}
      <div className="grid items-start gap-10 grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] min-w-[720px]">
        {/* SIGN IN (left col) */}
        <section>
          <h1 className="text-[20px] font-semibold text-gray-900">Sign in</h1>

          {/* Email */}
          <div className="mt-6 space-y-2">
            <label className="text-[12px] text-gray-800">
              Email<span className="text-red-500 ml-[2px]">*</span>
            </label>
            <div className="relative">
              <input
                type="email"
                placeholder="Email address"
                className="h-10 w-full rounded-md border border-gray-300 px-3 pr-10 text-[13px] outline-none"
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M4 4h16v16H4z" opacity=".05" />
                  <path d="M4 6l8 6 8-6" />
                </svg>
              </span>
            </div>
          </div>

          {/* Password */}
          <div className="mt-4 space-y-2">
            <label className="text-[12px] text-gray-800">
              Password<span className="text-red-500 ml-[2px]">*</span>
            </label>
            <div className="relative">
              <input
                type={showPwdIn ? "text" : "password"}
                placeholder="password"
                className="h-10 w-full rounded-md border border-gray-300 px-3 pr-10 text-[13px] outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPwdIn((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                aria-label="toggle password"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>
          </div>

          {/* remember + forgot */}
          <div className="mt-3 flex items-center justify-between">
            <label className="inline-flex items-center gap-2 text-[12px] text-gray-700">
              <input
                type="checkbox"
                defaultChecked
                className="h-[14px] w-[14px] rounded border-gray-300"
              />
              Remember for 30 days
            </label>
            <button className="text-[12px] text-gray-500 hover:text-gray-700">
              Forgot password
            </button>
          </div>

          {/* Sign in button (disabled visual like screenshot) */}
          <button
            disabled
            className="mt-5 h-11 w-full rounded-md bg-[#D8D8D8] text-[12px] font-semibold text-white"
          >
            SIGN IN
          </button>

          {/* OR divider */}
          <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-[12px] text-gray-400">
            <div className="h-px bg-gray-200" />
            <span>OR</span>
            <div className="h-px bg-gray-200" />
          </div>

          {/* Google sign in */}
          <button
            onClick={googleAuth}
            className="mt-4 inline-flex h-11 w-full items-center justify-center gap-3 rounded-md bg-[#2D2D2D] text-[13px] font-medium text-white"
          >
            <GoogleIcon />
            Sign in by google
          </button>

          {/* Alert line */}
          <p className="mt-5 flex items-center gap-2 text-[12px] text-red-500">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 7v6M12 17h.01" />
            </svg>
            Sign up to save $9 for free shipping with Ausff company through australian territory
          </p>
        </section>

        {/* vertical divider (middle col) */}
        <div className="w-px bg-gray-200 h-full" />

        {/* SIGN UP (right col) */}
        <section>
          <h2 className="text-[20px] font-semibold text-gray-900">Sign up</h2>

          {/* Name */}
          <div className="mt-6 space-y-2">
            <label className="text-[12px] text-gray-800">
              Name<span className="text-red-500 ml-[2px]">*</span>
            </label>
            <input
              placeholder="Full name"
              className="h-10 w-full rounded-md border border-gray-300 px-3 text-[13px] outline-none"
            />
          </div>

          {/* Email */}
          <div className="mt-4 space-y-2">
            <label className="text-[12px] text-gray-800">
              Email<span className="text-red-500 ml-[2px]">*</span>
            </label>
            <div className="relative">
              <input
                type="email"
                placeholder="Email address"
                className="h-10 w-full rounded-md border border-gray-300 px-3 pr-10 text-[13px] outline-none"
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M4 6l8 6 8-6" />
                </svg>
              </span>
            </div>
          </div>

          {/* Password */}
          <div className="mt-4 space-y-2">
            <label className="text-[12px] text-gray-800">
              Password<span className="text-red-500 ml-[2px]">*</span>
            </label>
            <div className="relative">
              <input
                type={showPwdUp ? "text" : "password"}
                placeholder="password"
                className="h-10 w-full rounded-md border border-gray-300 px-3 pr-10 text-[13px] outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPwdUp((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                aria-label="toggle password"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>
          </div>

          {/* Terms */}
          <label className="mt-4 flex items-start gap-2 text-[12px] text-gray-700">
            <input
              type="checkbox"
              className="mt-[2px] h-[14px] w-[14px] rounded border-gray-300"
            />
            <span>
              Terms and conditions agreement should start with an introduction
              that lets users know they’re reading a terms and conditions
              agreement
            </span>
          </label>

          {/* Sign up button (disabled visual) */}
          <button
            disabled
            className="mt-4 h-11 w-full rounded-md bg-[#D8D8D8] text-[12px] font-semibold text-white"
          >
            SIGN UP
          </button>

          {/* OR divider */}
          <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-[12px] text-gray-400">
            <div className="h-px bg-gray-200" />
            <span>OR</span>
            <div className="h-px bg-gray-200" />
          </div>

          {/* Google sign up */}
          <button
            onClick={googleAuth}
            className="mt-4 inline-flex h-11 w-full items-center justify-center gap-3 rounded-md bg-[#2D2D2D] text-[13px] font-medium text-white"
          >
            <GoogleIcon />
            Sign up by google
          </button>
        </section>
      </div>
    </main>
  );
}

function GoogleIcon() {
  return (
    <Image
      src="/images/google.png"   // <-- leading slash, served from /public
      alt="Google icon"
      width={18}
      height={18}
      priority={false}
    />
  );
}
