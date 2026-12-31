"use client";

import { useMemo, useState } from "react";
import { Send } from "lucide-react";
import { createContact } from "@/services/contact.service";

const initialForm = {
  name: "",
  phoneNumber: "",
  message: "",
};

const namePattern = /^[A-Za-z\s.'-]+$/;

function cleanPhone(value) {
  return value.replace(/\D/g, "").slice(0, 10);
}

function validateContact(values) {
  const errors = {};
  const name = values.name.trim();
  const phone = values.phoneNumber.trim();
  const digits = phone.replace(/\D/g, "");
  const message = values.message.trim();

  if (!name) {
    errors.name = "Name is required.";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (!namePattern.test(name)) {
    errors.name = "Use only letters and basic punctuation.";
  }

  if (!phone) {
    errors.phoneNumber = "Phone number is required.";
  } else if (digits.length !== 10) {
    errors.phoneNumber = "Enter a valid 10 digit mobile number.";
  }

  if (!message) {
    errors.message = "Message is required.";
  } else if (message.length < 10) {
    errors.message = "Message must be at least 10 characters.";
  } else if (message.length > 500) {
    errors.message = "Message cannot exceed 500 characters.";
  }

  return errors;
}

export default function ContactForm({ t }) {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const isInvalid = useMemo(() => Object.keys(errors).length > 0, [errors]);

  const handleChange = (event) => {
    const { name } = event.target;
    const value = name === "phoneNumber" ? cleanPhone(event.target.value) : event.target.value;

    setFormData((prev) => ({ ...prev, [name]: value }));
    setStatus(null);

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleBlur = () => {
    setErrors(validateContact(formData));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validateContact(formData);
    setErrors(nextErrors);
    setStatus(null);

    if (Object.keys(nextErrors).length) {
      return;
    }

    try {
      setLoading(true);
      await createContact({
        name: formData.name.trim(),
        phoneNumber: formData.phoneNumber.trim(),
        message: formData.message.trim(),
      });
      setFormData(initialForm);
      setErrors({});
      setStatus({ type: "success", message: t("successAlert") });
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        t("errorAlert");
      setStatus({ type: "error", message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="flex h-full flex-col justify-between" noValidate onSubmit={handleSubmit}>
      <div className="space-y-3">
        <ContactField
          error={errors.name}
          label={t("name")}
          name="name"
          onBlur={handleBlur}
          onChange={handleChange}
          placeholder={t("namePlaceholder")}
          value={formData.name}
        />

        <ContactField
          error={errors.phoneNumber}
          inputMode="tel"
          label={t("phoneNumber")}
          maxLength={10}
          name="phoneNumber"
          onBlur={handleBlur}
          onChange={handleChange}
          placeholder={t("phonePlaceholder")}
          type="tel"
          value={formData.phoneNumber}
        />

        <ContactField
          as="textarea"
          error={errors.message}
          label={t("message")}
          maxLength={500}
          name="message"
          onBlur={handleBlur}
          onChange={handleChange}
          placeholder={t("messagePlaceholder")}
          showCounter
          value={formData.message}
        />
      </div>

      {status && (
        <p
          className={`mt-4 rounded-md px-3 py-2 text-sm font-medium ${
            status.type === "success"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-red-50 text-[#b5122e]"
          }`}
          role="status"
        >
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-md bg-[#dc1739] px-5 text-sm font-semibold text-white transition hover:bg-[#bd1230] disabled:cursor-not-allowed disabled:opacity-65"
      >
        {loading ? t("sending") : t("sendMessage")}
        {!loading && <Send className="h-4 w-4" />}
      </button>

      {isInvalid && (
        <span className="sr-only">Please fix the highlighted contact form fields.</span>
      )}
    </form>
  );
}

function ContactField({
  as,
  error,
  label,
  name,
  type = "text",
  value,
  onChange,
  onBlur,
  placeholder,
  maxLength,
  showCounter,
  ...props
}) {
  const fieldId = `contact-${name}`;
  const errorId = `${fieldId}-error`;
  const baseClass =
    "mt-2 w-full rounded-md border bg-white px-3 text-sm font-normal text-gray-800 shadow-none outline-none transition placeholder:text-gray-400 focus:border-[#dc1739] focus:ring-2 focus:ring-[#dc1739]/15";
  const borderClass = error ? "border-[#dc1739]" : "border-[#d9d9d9]";

  return (
    <div>
      <label htmlFor={fieldId} className="block text-sm font-medium text-gray-800">
        {label}
      </label>
      {as === "textarea" ? (
        <>
          <textarea
            id={fieldId}
            name={name}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            placeholder={placeholder}
            maxLength={maxLength}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className={`${baseClass} ${borderClass} min-h-[84px] resize-none py-2.5`}
            {...props}
          />
          {showCounter && maxLength && (
            <div className="mt-1 text-right text-xs font-normal text-gray-400">
              {value.length}/{maxLength}
            </div>
          )}
        </>
      ) : (
        <input
          id={fieldId}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          maxLength={maxLength}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${baseClass} ${borderClass} h-10`}
          {...props}
        />
      )}
      {error && (
        <p id={errorId} className="mt-1 text-xs font-medium text-[#b5122e]">
          {error}
        </p>
      )}
    </div>
  );
}
