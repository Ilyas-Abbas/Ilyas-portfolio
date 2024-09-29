"use client";
import React, { useState, useEffect } from "react";

const CenteredAlert: React.FC<{ message: string; onClose: () => void }> = ({
  message,
  onClose,
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-sm w-full mx-4 shadow-lg transform transition-all ease-in-out duration-300 scale-100 opacity-100">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
            <svg
              className="h-6 w-6 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-2">
            Success!
          </h3>
          <p className="text-sm text-gray-500 mb-4">{message}</p>
          <button
            type="button"
            className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md hover:bg-green-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-500"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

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
  const [showSuccessAlert, setShowSuccessAlert] = useState(false); // Add state for success alert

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
      setShowSuccessAlert(true); // Show the success alert
      setFormData({
        name: "",
        email: "",
        company: "",
        source: "",
        details: "",
      }); // Reset form
    } else {
      alert("Failed to send email.");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-neutral">
      {showSuccessAlert && (
        <CenteredAlert
          message="Email sent successfully!"
          onClose={() => setShowSuccessAlert(false)}
        />
      )}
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
