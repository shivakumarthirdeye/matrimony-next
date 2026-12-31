// components/onboarding/TextInput.jsx

const TextInput = ({ label, error, required = false, hideError = false, ...props }) => {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-gray-800">
        {label}
        {required ? <span className="ml-1 text-red-600">*</span> : null}
      </label>

      <input
        {...props}
        required={required}
        className={`
          w-full rounded-lg border bg-white px-4 py-3 text-sm text-gray-950 outline-none transition
          placeholder:text-gray-400 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500
          focus:border-[#dc003d] focus:ring-2 focus:ring-[#dc003d]/15
          ${error ? "border-red-500" : "border-gray-200"}
        `}
      />

      {!hideError && error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
};

export default TextInput;
