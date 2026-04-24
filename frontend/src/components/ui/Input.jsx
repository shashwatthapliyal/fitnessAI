import React from "react";

const Input = React.forwardRef(
  (
    {
      label,
      type = "text",
      placeholder,
      error,
      required = false,
      disabled = false,
      className = "",
      ...props
    },
    ref,
  ) => {
    return (
      <div className="space-y-1">
        {label && (
          <label className="block text-sm font-medium text-gray-700">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        <input
          ref={ref} // ✅ CRITICAL
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed ${
            error ? "border-red-500" : "border-gray-300"
          } ${className}`}
          {...props} // ✅ includes name, onChange, onBlur
        />

        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    );
  },
);

export default Input;
