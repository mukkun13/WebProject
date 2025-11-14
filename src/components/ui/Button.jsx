import React from "react";

export function Button({
  children,
  className = "",
  variant = "default",
  ...props
}) {
  const base = "px-4 py-2 rounded-md font-medium transition duration-300";

  const variants = {
    default: "",
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
    outline: "border border-gray-400 hover:bg-gray-100",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
