"use client";

import { useId, useRef, useState, type FormEvent, type InputHTMLAttributes } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { DIVISIONS, DIVISION_BY_ID, type DivisionId } from "@/lib/divisions";
import { PRODUCTS, productsIn } from "@/lib/products";
import { RANGE } from "@/lib/range";
import { CONTACT } from "@/lib/contact";
import { FOCUS_RING } from "@/components/home/motion";

const FIELD =
  "peer block w-full rounded-none border-b border-slate-300 bg-transparent pb-3 pt-7 text-base text-[#0a1230] outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-transparent focus:border-[#0a1230] focus:shadow-[0_1px_0_#0a1230] aria-invalid:border-[#c81e1e]";
const LABEL =
  "pointer-events-none absolute left-0 top-1 text-xs text-slate-500 transition-all duration-200 peer-placeholder-shown:top-7 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs";

function Field({ label, error, ...input }: { label: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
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

/** Turn the filled form into a plain message. */
function toMessage(form: HTMLFormElement) {
  const data = new FormData(form);
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const division = value("division") as DivisionId;
  const rows = [
    ["Division", division ? DIVISION_BY_ID[division].name : ""],
    ["Product or service", value("product")],
    ["Name", value("name")],
    ["Company", value("company")],
    ["Phone", value("phone")],
    ["Email", value("email")],
  ];
  const head = rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
  return [...head, ...(value("job") ? ["", value("job")] : [])].join("\n");
}

/**
 * The enquiry form. There is no mail service behind it yet, so it never claims
 * to have sent anything: with CONTACT.email set it opens the visitor's own
 * email app, ready to send; until then it copies the enquiry.
 */
export default function ContactForm({
  division,
  onDivision,
  product,
  job,
}: {
  division: DivisionId | null;
  onDivision: (id: DivisionId) => void;
  product: string;
  job: string;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<{ name?: string; reach?: string; email?: string }>({});
  const [result, setResult] = useState<"" | "copied" | "opened" | "failed">("");
  const [message, setMessage] = useState("");
  const listId = useId();
  const jobId = useId();
  const names = [
    ...new Set([
      ...(division ? productsIn(division) : PRODUCTS).map((p) => p.name),
      ...(division ? RANGE[division] : Object.values(RANGE).flat()).flatMap((c) => c.items.map((i) => i.name)),
    ]),
  ];

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
    const found: typeof errors = {};
    if (!field("name").value.trim()) found.name = "Please add your name.";
    if (!field("phone").value.trim() && !field("email").value.trim()) found.reach = "Add a phone number or an email, so we can reply.";
    else if (!field("email").validity.valid) found.email = "This email address looks incomplete.";
    setErrors(found);
    if (found.name || found.reach || found.email) {
      setResult("");
      field(found.name ? "name" : found.reach ? "phone" : "email").focus();
      return;
    }

    const text = toMessage(form);
    setMessage(text);
    if (CONTACT.email) {
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Enquiry from the website")}&body=${encodeURIComponent(text)}`;
      setResult("opened");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setResult("copied");
    } catch {
      setResult("failed");
    }
  };

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={submit}
      onInput={() => {
        // Any change makes the last result out of date.
        setResult("");
        if (errors.name || errors.reach || errors.email) setErrors({});
      }}
      className="line-rise-soft"
      style={{ animationDelay: "0.25s" }}
    >
      <fieldset>
        <legend className="text-lg font-semibold tracking-[-0.02em]">Which division do you need?</legend>
        <div className="mt-5 grid grid-cols-2 gap-2">
          {DIVISIONS.map((d) => {
            const on = d.id === division;
            return (
              <label
                key={d.id}
                className="flex h-[68px] min-w-0 cursor-pointer items-center gap-3 rounded-lg px-4 text-[15px] font-medium leading-tight transition-colors duration-300 has-focus-visible:ring-2 has-focus-visible:ring-brand has-focus-visible:ring-offset-2 @min-[1200px]:h-[72px] @min-[1200px]:gap-4 @min-[1200px]:px-5 @min-[1200px]:text-base"
                style={{ backgroundColor: on ? d.color : "#f0f2f4", color: on ? (d.light ? "#18220a" : "#ffffff") : undefined }}
              >
                <input type="radio" name="division" value={d.id} checked={on} onChange={() => onDivision(d.id)} className="sr-only" />
                <span
                  aria-hidden="true"
                  className={`h-1.5 shrink-0 transition-[width,background-color] duration-300 ${on ? "w-7" : "w-4"}`}
                  style={{ backgroundColor: on ? "currentColor" : d.color }}
                />
                {d.name}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-7 grid gap-x-7 gap-y-3 sm:grid-cols-2">
        <Field label="Name" name="name" autoComplete="name" required error={errors.name} />
        <Field label="Company" name="company" autoComplete="organization" />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" error={errors.reach} />
        <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
        <div className="min-w-0 sm:col-span-2">
          <Field label="Product or service" name="product" list={listId} defaultValue={product} autoComplete="off" />
          <datalist id={listId}>
            {names.map((n) => (
              <option key={n} value={n} />
            ))}
          </datalist>
        </div>
        <div className="relative min-w-0 sm:col-span-2">
          <textarea id={jobId} name="job" rows={4} defaultValue={job} placeholder="Tell us about the job" className={`${FIELD} resize-none`} />
          <label htmlFor={jobId} className={LABEL}>
            Tell us about the job
          </label>
        </div>
      </div>

      <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <p role="status" className="min-w-0 text-sm leading-relaxed text-slate-600">
          {result === "copied" && "Copied. Nothing has been sent: paste it into an email or a message."}
          {result === "opened" && "Your email app should now be open with everything filled in. Press send there."}
          {result === "failed" && "Your browser blocked copying. Select the text below and copy it."}
          {!result &&
            (CONTACT.email
              ? "Opens your email app with everything filled in. You can attach drawings or photos there."
              : "Online sending isn’t switched on yet. This copies your enquiry, ready to paste.")}
        </p>
        <button
          type="submit"
          className={`group flex h-14 shrink-0 cursor-pointer items-center justify-between gap-6 rounded-full bg-brand pl-7 pr-2 text-base font-medium text-white transition-colors hover:bg-[#0a1230] ${FOCUS_RING}`}
        >
          {CONTACT.email ? "Send enquiry" : result === "copied" ? "Copied" : "Copy enquiry"}
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0a1230]" aria-hidden="true">
            {CONTACT.email ? (
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            ) : result === "copied" ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </span>
        </button>
      </div>
      {result === "failed" && (
        <textarea readOnly rows={7} value={message} aria-label="Your enquiry" onFocus={(e) => e.currentTarget.select()} className="mt-4 w-full rounded-lg bg-[#f0f2f4] p-4 text-sm" />
      )}
    </form>
  );
}
