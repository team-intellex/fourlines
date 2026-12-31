"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { DIVISIONS, DIVISION_BY_ID, type DivisionId } from "@/lib/divisions";
import { PRODUCTS, productsIn } from "@/lib/products";
import { RANGE } from "@/lib/range";
import { mailLink, whatsappLink } from "@/lib/contact";
import { SITE_URL } from "@/lib/site";
import Field, { FIELD, LABEL } from "@/components/contact/Field";
import { FOCUS_RING } from "@/components/home/motion";

const BUTTON = `flex h-13 min-w-0 cursor-pointer items-center justify-center gap-2.5 rounded-full text-[15px] font-semibold transition-colors ${FOCUS_RING}`;

const WhatsAppMark = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

/** Turn the filled form into a plain message. `path` is the chosen product's own page. */
function toMessage(form: HTMLFormElement, path?: string) {
  const data = new FormData(form);
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const division = value("division") as DivisionId;
  const rows = [
    ["Division", division ? DIVISION_BY_ID[division].name : ""],
    ["Product or service", value("product")],
    ["Page", path ? SITE_URL + path : ""],
    ["Name", value("name")],
    ["Company", value("company")],
    ["Phone", value("phone")],
    ["Email", value("email")],
  ];
  const head = rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
  return [...head, ...(value("job") ? ["", value("job")] : [])].join("\n");
}

/**
 * The enquiry form. There is no mail service behind it, so it never claims to
 * have sent anything: it opens the visitor's own email app, ready to send.
 * The Contact page and the product pop-up share it; the pop-up (`popup`) also
 * offers WhatsApp.
 */
export default function ContactForm({
  division,
  onDivision,
  product,
  job,
  popup = false,
  path,
}: {
  division: DivisionId | null;
  onDivision: (id: DivisionId) => void;
  product: string;
  job: string;
  popup?: boolean;
  /** The product's own page, when it has one. */
  path?: string;
}) {
  const [errors, setErrors] = useState<{ name?: string; reach?: string; email?: string }>({});
  const [opened, setOpened] = useState(false);
  const listId = useId();
  const jobId = useId();
  const names = [
    ...new Set([
      ...(division ? productsIn(division) : PRODUCTS).map((p) => p.name),
      ...(division ? RANGE[division] : Object.values(RANGE).flat()).flatMap((c) => c.items.map((i) => i.name)),
    ]),
  ];

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
    const found: typeof errors = {};
    if (!field("name").value.trim()) found.name = "Please add your name.";
    if (!field("phone").value.trim() && !field("email").value.trim()) found.reach = "Add a phone number or an email, so we can reply.";
    else if (!field("email").validity.valid) found.email = "This email address looks incomplete.";
    setErrors(found);
    if (found.name || found.reach || found.email) {
      setOpened(false);
      field(found.name ? "name" : found.reach ? "phone" : "email").focus();
      return;
    }

    // The page only belongs in the message while the product is still the one it shows.
    const chosen = field("product").value.trim();
    const text = toMessage(form, chosen === product ? path : undefined);
    const by = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (by?.value === "whatsapp") window.open(whatsappLink(text), "_blank", "noopener");
    else window.location.href = mailLink(chosen ? `Enquiry: ${chosen}` : "Enquiry from the website", text);
    setOpened(true);
  };

  return (
    <form
      noValidate
      onSubmit={submit}
      onInput={() => {
        // Any change makes the last result out of date.
        setOpened(false);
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
                className="flex h-[68px] min-w-0 cursor-pointer items-center gap-3 rounded-lg px-4 text-[15px] max-[359px]:gap-2 max-[359px]:px-3 max-[359px]:text-[13px] font-medium leading-tight transition-colors duration-300 has-focus-visible:ring-2 has-focus-visible:ring-brand has-focus-visible:ring-offset-2 @min-[1200px]:h-[72px] @min-[1200px]:gap-4 @min-[1200px]:px-5 @min-[1200px]:text-base"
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

      {popup ? (
        <>
          <div className="mt-6 grid grid-cols-2 gap-2.5">
            <button type="submit" value="whatsapp" className={`${BUTTON} bg-[#25d366] hover:bg-[#1fbd5a]`}>
              <WhatsAppMark />
              WhatsApp
            </button>
            <button type="submit" value="mail" className={`${BUTTON} bg-brand text-white hover:bg-[#0a1230]`}>
              <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
              Email
            </button>
          </div>
          <p role="status" className="mt-3 text-center text-[13px] text-slate-600">
            {opened ? "It should now be open with everything filled in. Press send there." : "Opens with everything filled in. Just press send."}
          </p>
        </>
      ) : (
        <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <p role="status" className="min-w-0 text-sm leading-relaxed text-slate-600">
            {opened
              ? "Your email app should now be open with everything filled in. Press send there."
              : "Opens your email app with everything filled in. You can attach drawings or photos there."}
          </p>
          <button
            type="submit"
            className={`group flex h-14 shrink-0 cursor-pointer items-center justify-between gap-6 rounded-full bg-brand pl-7 pr-2 text-base font-medium text-white transition-colors hover:bg-[#0a1230] ${FOCUS_RING}`}
          >
            Send enquiry
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0a1230]" aria-hidden="true">
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </button>
        </div>
      )}
    </form>
  );
}
