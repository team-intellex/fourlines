import { useId, type InputHTMLAttributes } from "react";

export const FIELD =
  "peer block w-full rounded-none border-b border-slate-300 bg-transparent pb-3 pt-7 text-base text-[#0a1230] outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-transparent focus:border-[#0a1230] focus:shadow-[0_1px_0_#0a1230] aria-invalid:border-[#c81e1e]";
export const LABEL =
  "pointer-events-none absolute left-0 top-1 text-xs text-slate-500 transition-all duration-200 peer-placeholder-shown:top-7 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs";

/** One line of an enquiry form; its label moves up once it is filled in. */
export default function Field({ label, error, ...input }: { label: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className="min-w-0">
      <div className="relative">
        <input id={id} placeholder={label} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} className={FIELD} {...input} />
        <label htmlFor={id} className={LABEL}>
          {label}
        </label>
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#c81e1e]">
          {error}
        </p>
      )}
    </div>
  );
}
