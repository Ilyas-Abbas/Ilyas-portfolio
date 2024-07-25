"use client";
import React, { useState } from "react";

type FormData = {
  name: string;
  email: string;
  company: string;
  source: string;
  details: string;
};

type Errors = {
  name?: string;
  email?: string;
  company?: string;
  source?: string;
  details?: string;
};

export default function Form() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    source: "",
    details: "",
  });

  const [errors, setErrors] = useState<Errors>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const validateForm = () => {
    const newErrors: Errors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Invalid email address";
    }

    if (!formData.company.trim()) {
      newErrors.company = "Company name is required";
    }

    if (!formData.source.trim()) {
      newErrors.source = "Source is required";
    }

    if (!formData.details.trim()) {
      newErrors.details = "Project details are required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const response = await fetch("/api/send_email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      alert("Email sent successfully!");
    } else {
      alert("Failed to send email.");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-neutral">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-3xl grid grid-cols-2 gap-4"
      >
        <label className="block text-gray-700 text-md font-bold mb-4">
          to ilyas.abbas.dev@gmail.com
        </label>
        <label className="block text-gray-700 text-sm font-bold mb-2"></label>
        <label className="block text-gray-700 text-sm font-bold mb-2">
          01. Your Name
        </label>
        <div>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="full name"
            className={`input input-ghost w-full max-w-s ${
              errors.name ? "border-red-500" : ""
            }`}
          />
          {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
        </div>

        <label className="block text-gray-700 text-sm font-bold mb-2">
          02. Email Address
        </label>
        <div>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="youremail@gmail.com"
            className={`input input-ghost w-full max-w-md ${
              errors.email ? "border-red-500" : ""
            }`}
          />
          {errors.email && (
            <p className="text-red-500 text-xs">{errors.email}</p>
          )}
        </div>

        <label className="block text-gray-700 text-sm font-bold mb-2">
          03. Company Name
        </label>
        <div>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Company name"
            className={`input input-ghost w-full max-w-xs ${
              errors.company ? "border-red-500" : ""
            }`}
          />
          {errors.company && (
            <p className="text-red-500 text-xs">{errors.company}</p>
          )}
        </div>

        <label className="block text-gray-700 text-sm font-bold mb-2">
          04. Where did you hear about me?
        </label>
        <div>
          <input
            type="text"
            name="source"
            value={formData.source}
            onChange={handleChange}
            placeholder="Source"
            className={`input input-ghost w-full mb-4 ${
              errors.source ? "border-red-500" : ""
            }`}
          />
          {errors.source && (
            <p className="text-red-500 text-xs">{errors.source}</p>
          )}
        </div>

        <label className="block text-gray-700 text-sm font-bold mb-2">
          05. More details about the project
        </label>
        <div>
          <textarea
            name="details"
            value={formData.details}
            onChange={handleChange}
            className={`textarea textarea-ghost w-full mb-4 ${
              errors.details ? "border-red-500" : ""
            }`}
            placeholder="Brief summary, your timeline, goals, etc."
          ></textarea>
          {errors.details && (
            <p className="text-red-500 text-xs">{errors.details}</p>
          )}
        </div>

        <div className="col-span-2">
          <button type="submit" className="btn btn-primary w-auto">
            SEND MESSAGE
          </button>
        </div>
      </form>
    </div>
  );
}
