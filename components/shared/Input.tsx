"use client";

import { forwardRef, useId } from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className = "", error, id, type = "text", ...rest },
  ref
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = error ? `${inputId}-error` : undefined;

  const inputBaseClasses =
    "w-full text-lg rounded-lg border bg-background px-3 py-2 text-foreground placeholder:text-graphite-400 transition-colors focus:outline-none focus:ring-[3px] focus:ring-brand-400 disabled:cursor-not-allowed disabled:opacity-50";
  const defaultBorder = "border-brand-950";
  const errorBorder = "border-magenta-600";
  const errorTextClasses = "mt-1 text-sm text-magenta-600";
  const borderClasses = error ? errorBorder : defaultBorder;

  const inputClasses = `${inputBaseClasses} ${borderClasses} ${className}`;

  return (
    <div>
      <input
        ref={ref}
        id={inputId}
        type={type}
        aria-invalid={!!error}
        aria-describedby={errorId}
        className={inputClasses}
        {...rest}
      />
      {error && (
        <p id={errorId} className={errorTextClasses}>
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = "Input";

export default Input;
