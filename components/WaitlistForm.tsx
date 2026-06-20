"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function WaitlistForm() {
  const [form, setForm] = useState({
    store_name: "",
    owner_name: "",
    whatsapp: "",
    store_type: "",
    city: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function set(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setForm({ store_name: "", owner_name: "", whatsapp: "", store_type: "", city: "" });
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="bg-[#e8f7f2] border border-[#1D9E75] rounded-2xl p-8 text-center max-w-xl mx-auto">
        <div className="w-12 h-12 bg-[#1D9E75] rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">You're on the list!</h3>
        <p className="text-gray-600">
          We'll reach out on WhatsApp when Adepa is ready for your store. Expect to hear from us
          within 48 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 max-w-xl mx-auto shadow-sm"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Store Name <span className="text-[#1D9E75]">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="Kemi's Pharmacy"
            value={form.store_name}
            onChange={(e) => set("store_name", e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D9E75] focus:ring-1 focus:ring-[#1D9E75]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Your Name <span className="text-[#1D9E75]">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="Kemi Adeyemi"
            value={form.owner_name}
            onChange={(e) => set("owner_name", e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D9E75] focus:ring-1 focus:ring-[#1D9E75]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            WhatsApp Number <span className="text-[#1D9E75]">*</span>
          </label>
          <input
            type="tel"
            required
            placeholder="+234 801 234 5678"
            value={form.whatsapp}
            onChange={(e) => set("whatsapp", e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D9E75] focus:ring-1 focus:ring-[#1D9E75]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            City <span className="text-[#1D9E75]">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="Lagos"
            value={form.city}
            onChange={(e) => set("city", e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D9E75] focus:ring-1 focus:ring-[#1D9E75]"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Store Type <span className="text-[#1D9E75]">*</span>
          </label>
          <select
            required
            value={form.store_type}
            onChange={(e) => set("store_type", e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#1D9E75] focus:ring-1 focus:ring-[#1D9E75] bg-white"
          >
            <option value="">Select your store type…</option>
            <option value="pharmacy">Pharmacy</option>
            <option value="supermarket">Supermarket / Minimart</option>
            <option value="boutique">Boutique / Fashion</option>
            <option value="other">Other Retail</option>
          </select>
        </div>
      </div>

      {status === "error" && (
        <p className="mt-4 text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-5 w-full bg-[#1D9E75] hover:bg-[#178a63] disabled:opacity-60 text-white font-semibold rounded-lg py-3 text-sm transition-colors"
      >
        {status === "loading" ? "Joining…" : "Join the Waitlist"}
      </button>

      <p className="mt-3 text-xs text-gray-400 text-center">
        No spam. We'll only contact you about Adepa.
      </p>
    </form>
  );
}
