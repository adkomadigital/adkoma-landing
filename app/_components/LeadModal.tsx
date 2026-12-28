"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  ArrowUpRight,
  Calendar,
  Link2,
  Mail,
  MessageSquareText,
  Phone,
  User,
  X,
} from "lucide-react";

export const LeadModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setIsOpen(true);
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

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

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071c3c]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Request a Free Consultation"
    >
      <div className="animate-hero-slide-in relative w-full max-w-[490px] overflow-hidden rounded-3xl border border-white/20 bg-white shadow-[0_25px_70px_rgba(7,28,60,0.35)]">
        {/* Modern Dark Header */}
        <div className="relative bg-gradient-to-r from-[#071c3c] via-[#0a244d] to-[#071c3c] px-6 py-5 text-white">
          <div className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[#4be000]/20 blur-2xl" />
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-3 pr-8">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4be000] text-[#071c3c] shadow-md shadow-[#4be000]/30">
              <Calendar className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <span className="inline-block rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#4be000] uppercase">
                Free Growth Audit
              </span>
              <h3 className="mt-0.5 text-lg font-extrabold leading-tight text-white">
                Request a Free Consultation
              </h3>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 p-5 sm:p-6">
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

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 flex h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#4be000] text-sm font-bold text-[#071c3c] shadow-md shadow-[#4be000]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#41c700] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{isSubmitting ? "Sending..." : "Send Enquiry"}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          {error && (
            <p className="text-center text-xs font-medium text-red-600">
              {error}
            </p>
          )}

          {submitted && (
            <p className="text-center text-xs font-medium text-[#16a34a]">
              Thank you! Your enquiry has been received.
            </p>
          )}
        </form>
      </div>
    </div>
  );
};
