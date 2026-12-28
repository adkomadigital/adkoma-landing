"use client";

import { FormEvent, useState } from "react";
import {
  ArrowUpRight,
  BarChart2,
  Calendar,
  Link2,
  Mail,
  MessageSquareText,
  Phone,
  User,
  UserCheck,
  Zap,
} from "lucide-react";

export const LeadSection = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, website, message }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong.");
      }

      setSubmitted(true);
      setName("");
      setPhone("");
      setEmail("");
      setWebsite("");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to submit enquiry."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="w-full bg-white px-4 py-14 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-[1266px]">
        <div className="relative grid grid-cols-1 items-center gap-8 rounded-3xl bg-gradient-to-br from-[#071c3c] via-[#0a244d] to-[#06152e] p-6 shadow-xl sm:p-10 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-12">
          {/* Decorative Ambient Glows */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
            <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[#4be000]/10 blur-3xl" />
            <div className="absolute -right-16 -bottom-24 h-72 w-72 rounded-full bg-[#0d6efd]/20 blur-3xl" />
          </div>

          {/* Left Content */}
          <div className="relative z-10 lg:col-span-6">
            <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Let&apos;s Discuss
              <br />
              Your <span className="text-[#4be000]">Growth Goals</span>
            </h2>

            <p className="mt-4 max-w-[460px] text-sm leading-relaxed text-slate-300 sm:text-base">
              Have a project, campaign idea or a business goal? Share your
              details and our team will get back to you shortly.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#4be000]">
                  <Zap className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Quick Response</p>
                  <p className="mt-0.5 text-[11px] text-slate-300">
                    (Within 24 Hours)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#4be000]">
                  <UserCheck className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">
                    Expert Consultation
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-300">
                    (Strategy &amp; Planning)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#4be000]">
                  <BarChart2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Growth-Focused</p>
                  <p className="mt-0.5 text-[11px] text-slate-300">
                    (Real, Measurable Result)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="relative z-10 lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-gray-100/80 bg-white p-5 shadow-[0_20px_50px_rgba(7,28,60,0.18)] sm:p-7 lg:-my-16"
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#4be000] text-white">
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold text-[#0b132b] sm:text-xl">
                  Request a Free Consultation
                </h3>
              </div>

              <div className="space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="flex items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 py-2.5 focus-within:border-[#0d6efd]">
                    <User className="h-4 w-4 shrink-0 text-gray-500" aria-hidden="true" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name *"
                      className="w-full bg-transparent text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none"
                    />
                  </label>

                  <label className="flex items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 py-2.5 focus-within:border-[#0d6efd]">
                    <Phone className="h-4 w-4 shrink-0 text-gray-500" aria-hidden="true" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number *"
                      className="w-full bg-transparent text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none"
                    />
                  </label>
                </div>

                <label className="flex items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 py-2.5 focus-within:border-[#0d6efd]">
                  <Mail className="h-4 w-4 shrink-0 text-gray-500" aria-hidden="true" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address *"
                    className="w-full bg-transparent text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none"
                  />
                </label>

                <label className="flex items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 py-2.5 focus-within:border-[#0d6efd]">
                  <Link2 className="h-4 w-4 shrink-0 text-gray-500" aria-hidden="true" />
                  <input
                    type="text"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="Business / Website (Optional)"
                    className="w-full bg-transparent text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none"
                  />
                </label>

                <label className="flex items-start gap-2.5 rounded-xl border border-gray-200 px-3.5 py-2.5 focus-within:border-[#0d6efd]">
                  <MessageSquareText
                    className="mt-0.5 h-4 w-4 shrink-0 text-gray-500"
                    aria-hidden="true"
                  />
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you? *"
                    className="w-full resize-none bg-transparent text-sm text-[#111827] placeholder:text-gray-400 focus:outline-none"
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-4 flex h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#4be000] text-sm font-bold text-[#071c3c] shadow-md shadow-[#4be000]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#41c700] hover:shadow-lg hover:shadow-[#4be000]/30 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{isSubmitting ? "Sending..." : "Send Enquiry"}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {error && (
                <p className="mt-2.5 text-center text-xs font-medium text-red-600">
                  {error}
                </p>
              )}

              {submitted && (
                <p className="mt-2.5 text-center text-xs font-medium text-[#16a34a]">
                  Thank you! Your enquiry has been received.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
