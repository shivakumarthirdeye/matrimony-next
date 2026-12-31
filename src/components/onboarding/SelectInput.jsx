// components/onboarding/SelectInput.jsx

const SelectInput = ({ label, error, children, required = false, ...props }) => {
  return (
    <div className="space-y-1 sm:space-y-1.5">
      <label className="text-xs font-medium text-gray-800 sm:text-sm">
        {label}
        {required ? <span className="ml-1 text-red-600">*</span> : null}
      </label>

      <select
        {...props}
        required={required}
        className={`
          w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-gray-950 outline-none transition
          disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500
          focus:border-[#dc003d] focus:ring-2 focus:ring-[#dc003d]/15
          sm:px-4 sm:py-3
          ${error ? "border-red-500" : "border-gray-200"}
        `}
      >
        {children}
      </select>

      {error && <p className="text-[11px] text-red-500 sm:text-xs">{error}</p>}
    </div>
  );
};

export default SelectInput;