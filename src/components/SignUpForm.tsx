"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { JasperLogo } from "@/components/icons";

// ---------------------------------------------------------------------------
// Google icon
// ---------------------------------------------------------------------------
function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615Z" fill="#4285F4"/>
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18Z" fill="#34A853"/>
      <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332Z" fill="#FBBC05"/>
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58Z" fill="#EA4335"/>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Eye icon
// ---------------------------------------------------------------------------
function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ) : (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Checkmark icon
// ---------------------------------------------------------------------------
function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fa4028" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5"/>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Logos to show in right panel (pick 5 from existing assets)
// ---------------------------------------------------------------------------
const TRUST_LOGOS = [
  { src: "/images/logos/boeing.webp",       alt: "Boeing" },
  { src: "/images/logos/loreal.webp",       alt: "L'Oréal" },
  { src: "/images/logos/cushman.webp",      alt: "Cushman & Wakefield" },
  { src: "/images/logos/harpercollins.webp",alt: "HarperCollins" },
  { src: "/images/logos/accenture.webp",    alt: "Accenture" },
];

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
export function SignUpForm() {
  const [email, setEmail]           = useState("");
  const [password, setPassword]     = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading]   = useState(false);
  const [errors, setErrors]         = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const e: { email?: string; password?: string } = {};
    if (!email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email address";
    if (!password) e.password = "Password is required";
    else if (password.length < 8) e.password = "Must be at least 8 characters";
    return e;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500);
  };

  return (
    /* Page root — light grey background */
    <div
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12"
      style={{ backgroundColor: "#f2f2f5" }}
    >
      {/* ------------------------------------------------------------------ */}
      {/* Abstract decorative image — bottom-left corner, small              */}
      {/* ------------------------------------------------------------------ */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 select-none"
        style={{ width: 340, height: 340 }}
        aria-hidden="true"
      >
        <Image
          src="/images/signup-bg.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-70"
          style={{ maskImage: "radial-gradient(ellipse 80% 80% at 20% 80%, black 30%, transparent 75%)" }}
          priority
        />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Content row: card + right panel                                     */}
      {/* ------------------------------------------------------------------ */}
      <div className="relative z-10 flex w-full max-w-[960px] items-start gap-16">

        {/* ============================================================== */}
        {/* White card                                                       */}
        {/* ============================================================== */}
        <div className="w-full max-w-[460px] flex-none rounded-2xl bg-white px-10 py-10 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.04),0_20px_60px_-8px_rgba(0,6,61,0.10),0_0_0_1px_rgba(0,0,0,0.04)]">
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <Link href="/" aria-label="Jasper home">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#fa4028]">
                  <JasperLogo className="h-5 w-5 text-white" />
                </div>
                <span
                  className="text-[20px] font-[500] tracking-[-0.02em] text-[#00063d]"
                  style={{ fontFamily: "Feature, Georgia, serif" }}
                >
                  Jasper
                </span>
              </div>
            </Link>
          </div>

          {/* Heading */}
          <div className="mb-7 text-center">
            <h1
              className="mb-1.5 text-[1.625rem] font-[700] leading-[1.1] tracking-[-0.02em] text-[#00063d]"
              style={{ fontFamily: "ABC ROM, Arial, sans-serif" }}
            >
              Create your account
            </h1>
            <p className="text-[14px] leading-[1.5] text-[#7d7d7e]">
              Sign up for a free trial. No credit card needed.
            </p>
          </div>

          {/* Google */}
          <button
            type="button"
            className="mb-3 flex w-full items-center justify-center gap-3 rounded-lg border border-[#e0e0e1] bg-white px-4 py-3 text-[14px] font-[500] text-[#00063d] transition-[border-color,box-shadow] duration-150 hover:border-[#bbbabc] hover:shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
          >
            <GoogleIcon />
            Continue with Google
          </button>

          {/* OR divider */}
          <div className="relative my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#e0e0e1]" />
            <span className="text-[12px] font-[450] text-[#9b9b9b]">or</span>
            <div className="h-px flex-1 bg-[#e0e0e1]" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="email" className="mb-1.5 block text-[13px] font-[500] text-[#00063d]">
                Work email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors(p => ({ ...p, email: undefined })); }}
                className={`w-full rounded-lg border px-3.5 py-2.5 text-[14px] text-[#00063d] placeholder:text-[#bbbabc] outline-none transition-[border-color,box-shadow] duration-150 focus:border-[#00063d] focus:shadow-[0_0_0_3px_rgba(0,6,61,0.08)] ${errors.email ? "border-[#fa4028] bg-[#fff7f5]" : "border-[#e0e0e1] bg-white"}`}
              />
              {errors.email && <p className="mt-1.5 text-[12px] text-[#fa4028]">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="mb-1.5 block text-[13px] font-[500] text-[#00063d]">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Min. 8 characters"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); if (errors.password) setErrors(p => ({ ...p, password: undefined })); }}
                  className={`w-full rounded-lg border px-3.5 py-2.5 pr-10 text-[14px] text-[#00063d] placeholder:text-[#bbbabc] outline-none transition-[border-color,box-shadow] duration-150 focus:border-[#00063d] focus:shadow-[0_0_0_3px_rgba(0,6,61,0.08)] ${errors.password ? "border-[#fa4028] bg-[#fff7f5]" : "border-[#e0e0e1] bg-white"}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9b9b9b] hover:text-[#00063d]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <EyeIcon open={showPassword} />
                </button>
              </div>
              {errors.password && <p className="mt-1.5 text-[12px] text-[#fa4028]">{errors.password}</p>}
              {/* Strength bar */}
              {password.length > 0 && !errors.password && (
                <div className="mt-2 flex gap-1">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="h-1 flex-1 rounded-full transition-colors duration-200" style={{
                      backgroundColor: password.length < 6 ? (i===1?"#fa4028":"#e0e0e1") : password.length < 10 ? (i<=2?"#fff133":"#e0e0e1") : (i<=3?"#96ff6f":"#e0e0e1"),
                    }}/>
                  ))}
                </div>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#fa4028] bg-[#fa4028] py-3 text-[14px] font-[500] text-white transition-[border-color,background-color] duration-150 hover:border-[#801a10] hover:bg-[#801a10] disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeLinecap="round"/></svg>
                  Creating account...
                </>
              ) : "Create account"}
            </button>
          </form>

          {/* Legal */}
          <p className="mt-5 text-center text-[12px] leading-[1.6] text-[#9b9b9b]">
            By creating an account, I accept the Jasper{" "}
            <Link href="/terms" className="font-[500] text-[#00063d] underline underline-offset-2 hover:text-[#fa4028]">Terms of Service</Link>
            {" "}and{" "}
            <Link href="/privacy" className="font-[500] text-[#00063d] underline underline-offset-2 hover:text-[#fa4028]">Privacy Policy</Link>.
          </p>

          {/* Sign in link */}
          <p className="mt-5 text-center text-[13px] text-[#7d7d7e]">
            Already have an account?{" "}
            <Link href="/login" className="font-[500] text-[#00063d] underline underline-offset-2 hover:text-[#fa4028]">
              Log in
            </Link>
          </p>
        </div>

        {/* ============================================================== */}
        {/* Right — marketing copy (hidden on mobile)                       */}
        {/* ============================================================== */}
        <div className="relative hidden flex-1 pt-4 lg:block">
          {/* Art background */}
          <div
            className="pointer-events-none absolute select-none"
            style={{
              width: 640,
              height: 640,
              bottom: -450,
              right: -300,
            }}
            aria-hidden="true"
          >
            <Image
              src="/images/signup-art-page-bg.png"
              alt=""
              fill
              className="object-cover object-[54%_60%] opacity-50"
              sizes="640px"
              style={{
                maskImage: "radial-gradient(ellipse 80% 82% at 58% 62%, rgba(0,0,0,0.95) 26%, rgba(0,0,0,0.78) 48%, rgba(0,0,0,0.22) 72%, transparent 84%)",
                WebkitMaskImage: "radial-gradient(ellipse 80% 82% at 58% 62%, rgba(0,0,0,0.95) 26%, rgba(0,0,0,0.78) 48%, rgba(0,0,0,0.22) 72%, transparent 84%)",
              }}
            />
          </div>
          <h2
            className="mb-5 text-[2rem] font-[700] leading-[1.15] tracking-[-0.02em] text-[#00063d]"
            style={{ fontFamily: "ABC ROM, Arial, sans-serif" }}
          >
            Try Jasper free for 14 days
          </h2>

          <ul className="mb-8 space-y-3">
            {[
              "Create on-brand content 10× faster",
              "Maintain brand voice across every channel",
              "Scale marketing without scaling headcount",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[15px] leading-[1.5] text-[#00063d]">
                <span className="mt-0.5 flex-none"><CheckIcon /></span>
                {item}
              </li>
            ))}
          </ul>

          {/* Trust */}
          <p className="mb-4 text-[13px] text-[#7d7d7e]">
            Trusted by{" "}
            <strong className="font-[600] text-[#00063d]">750,000+ marketers</strong>
            {" "}worldwide
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {TRUST_LOGOS.map((logo) => (
              <div key={logo.alt} className="relative h-7 w-24">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  className="object-contain object-left opacity-60 grayscale"
                  sizes="96px"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
