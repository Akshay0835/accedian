"use client";

import React, { useState, useEffect } from "react";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EnquiryModal({ isOpen, onClose }: EnquiryModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    designation: "",
    requirements: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ success: boolean; message: string } | null>(null);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden"; // Disable scroll when modal is open
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Full Name is required.";
    
    if (!formData.email.trim()) {
      tempErrors.email = "Corporate Email is required.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        tempErrors.email = "Please provide a valid corporate email.";
      }
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required.";
    } else {
      const phoneRegex = /^\+?[0-9\s-]{10,15}$/;
      if (!phoneRegex.test(formData.phone.replace(/\s+/g, ""))) {
        tempErrors.phone = "Please provide a valid phone number (min 10 digits).";
      }
    }

    if (!formData.company.trim()) tempErrors.company = "Company Name is required.";
    if (!formData.designation.trim()) tempErrors.designation = "Designation is required.";
    if (!formData.requirements.trim()) tempErrors.requirements = "Please describe your training goals.";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitResult(null);

    try {
      const res = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setSubmitResult({ success: true, message: data.message });
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          designation: "",
          requirements: "",
        });
      } else {
        setSubmitResult({ success: false, message: data.error || "Submission failed." });
      }
    } catch (err) {
      setSubmitResult({
        success: false,
        message: "Network error. Please check your internet connection.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Container */}
      <div className="bg-white border border-slate-100 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden relative z-10 max-h-[90vh] flex flex-col transform transition-transform duration-300">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex flex-col">
            Enterprise Training Enquiry
            <span className="text-xs text-slate-500 font-semibold mt-1">
              Empower your workforce with targeted training
            </span>
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-500 flex items-center justify-center cursor-pointer transition-colors active:scale-90"
            aria-label="Close modal"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable Content Form */}
        <div className="p-6 overflow-y-auto flex-1">
          {submitResult && submitResult.success ? (
            /* Success View */
            <div className="text-center py-8 space-y-5">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h4 className="text-2xl font-extrabold text-slate-900">Thank You!</h4>
              <p className="text-slate-600 font-semibold max-w-xs mx-auto leading-relaxed">
                {submitResult.message}
              </p>
              <div className="pt-4">
                <button
                  onClick={() => {
                    setSubmitResult(null);
                    onClose();
                  }}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-xl cursor-pointer shadow-md transition-colors active:scale-95"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            /* Standard Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              {submitResult && !submitResult.success && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-xl text-sm font-semibold flex items-start gap-2.5">
                  <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>{submitResult.message}</span>
                </div>
              )}

              {/* Name */}
              <div className="space-y-1">
                <label htmlFor="name" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={`w-full px-4 py-3 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2 ${
                    errors.name
                      ? "border-rose-300 focus:ring-rose-200 focus:border-rose-400"
                      : "border-slate-200 focus:ring-primary-light focus:border-primary"
                  }`}
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-rose-500 text-xs font-semibold">{errors.name}</p>}
              </div>

              {/* Email & Phone grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email */}
                <div className="space-y-1">
                  <label htmlFor="email" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                    Corporate Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2 ${
                      errors.email
                        ? "border-rose-300 focus:ring-rose-200 focus:border-rose-400"
                        : "border-slate-200 focus:ring-primary-light focus:border-primary"
                    }`}
                    placeholder="john@company.com"
                  />
                  {errors.email && <p className="text-rose-500 text-xs font-semibold">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label htmlFor="phone" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? "border-rose-300 focus:ring-rose-200 focus:border-rose-400"
                        : "border-slate-200 focus:ring-primary-light focus:border-primary"
                    }`}
                    placeholder="+1 555-0199"
                  />
                  {errors.phone && <p className="text-rose-500 text-xs font-semibold">{errors.phone}</p>}
                </div>
              </div>

              {/* Company & Designation grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Company */}
                <div className="space-y-1">
                  <label htmlFor="company" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                    Company Name
                  </label>
                  <input
                    id="company"
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2 ${
                      errors.company
                        ? "border-rose-300 focus:ring-rose-200 focus:border-rose-400"
                        : "border-slate-200 focus:ring-primary-light focus:border-primary"
                    }`}
                    placeholder="Acme Corp"
                  />
                  {errors.company && <p className="text-rose-500 text-xs font-semibold">{errors.company}</p>}
                </div>

                {/* Designation */}
                <div className="space-y-1">
                  <label htmlFor="designation" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                    Designation
                  </label>
                  <input
                    id="designation"
                    type="text"
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2 ${
                      errors.designation
                        ? "border-rose-300 focus:ring-rose-200 focus:border-rose-400"
                        : "border-slate-200 focus:ring-primary-light focus:border-primary"
                    }`}
                    placeholder="Director of L&D"
                  />
                  {errors.designation && <p className="text-rose-500 text-xs font-semibold">{errors.designation}</p>}
                </div>
              </div>

              {/* Requirements */}
              <div className="space-y-1">
                <label htmlFor="requirements" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Training Requirements
                </label>
                <textarea
                  id="requirements"
                  name="requirements"
                  value={formData.requirements}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  rows={4}
                  className={`w-full px-4 py-3 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2 ${
                    errors.requirements
                      ? "border-rose-300 focus:ring-rose-200 focus:border-rose-400"
                      : "border-slate-200 focus:ring-primary-light focus:border-primary"
                  }`}
                  placeholder="Describe your training goals, team size, preferred technologies..."
                />
                {errors.requirements && <p className="text-rose-500 text-xs font-semibold">{errors.requirements}</p>}
              </div>

              {/* Submit */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full text-white font-bold py-4 rounded-xl cursor-pointer shadow-lg transition-all flex items-center justify-center gap-2 ${
                    isSubmitting
                      ? "bg-slate-400 cursor-not-allowed shadow-none"
                      : "bg-primary hover:bg-primary-dark active:scale-95 hover:shadow-xl"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Submitting Enquiry...
                    </>
                  ) : (
                    "Submit Enquiry"
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
