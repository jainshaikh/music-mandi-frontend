import { ChangeEvent } from "react";
import { cn } from "@/lib/utils";
import RequiredMark from "@/components/public/RequiredMark";

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  helper?: string;
  error?: string;
  full?: boolean;
  placeholder?: string;
  autoComplete?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
};

export default function Field({
  label,
  name,
  type = "text",
  required = false,
  helper,
  error = "Check this field.",
  full = false,
  placeholder,
  autoComplete,
  value,
  onChange,
}: FieldProps) {
  return (
    <div className={cn("field", full && "full")}>
      <label htmlFor={name}>
        {label}
        {required ? <RequiredMark /> : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
      />
      {helper ? <span className="helper">{helper}</span> : null}
      <span className="error">{error}</span>
    </div>
  );
}
