"use client";

import { useRef } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import gsap from "gsap";
import { CONTACT } from "@/lib/contact";
import { FOCUS_RING, GUTTER, WordFill, useMotion } from "@/components/home/motion";

const CARDS = [
  {
    icon: Phone,
    label: "Call",
    value: CONTACT.phone,
    missing: "Number coming soon",
    note: CONTACT.phone2 && `Office ${CONTACT.phone2}`,
    href: CONTACT.phone && `tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: CONTACT.email,
    missing: "Address coming soon",
    note: "Quotes and drawings",
    href: CONTACT.email && `mailto:${CONTACT.email}`,
  },
  {
    icon: MapPin,
    label: "Visit",
    value: CONTACT.address,
    missing: "Location coming soon",
    note: CONTACT.country,
    href: CONTACT.address && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${CONTACT.address}, ${CONTACT.country}`)}`,
  },
];

/** Phone, email and address, then the map. Whatever hasn't been supplied says so. */
export default function ContactDirect() {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, (root) => {
    const cards = root.querySelectorAll("[data-card]");
    gsap.from(cards, {
      y: 60,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: { trigger: cards[0], start: "top 90%" },
    });
    // The squares turn clockwise with the scroll, like the hero's.
    gsap.fromTo(
      root.querySelectorAll("[data-square]"),
      { rotate: -40 },
      { rotate: -14, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom center", scrub: true } }
    );
  });

  return (
    <section ref={ref} className={`bg-white pb-24 pt-10 lg:pb-[120px] lg:pt-20 ${GUTTER}`}>
      <WordFill lines={["Or reach us *directly.*"]} />
      <div className="mt-10 grid gap-2.5 @min-[800px]:grid-cols-3 lg:mt-14">
        {CARDS.map(({ icon: Icon, label, value, missing, note, href }) => {
          const Card = href ? "a" : "div";
          return (
            <div key={label} data-card className="min-w-0">
              <Card
                {...(href ? { href } : {})}
                className={`group relative isolate flex h-full min-h-[164px] flex-col justify-between overflow-hidden rounded-lg bg-[#f0f2f4] p-6 lg:min-h-[270px] lg:p-8 ${href ? FOCUS_RING : ""}`}
              >
                <span aria-hidden="true" data-square className="absolute -right-[12%] top-[22%] -z-10 aspect-square w-[62%] rounded-[15%] bg-white" />
                <span className="flex items-center justify-between text-base text-slate-600">
                  {label}
                  {href ? <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" /> : <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />}
                </span>
                <span>
                  <span className={`block break-words text-[clamp(22px,2.1cqw,32px)] leading-tight tracking-[-0.03em] ${value ? "font-semibold" : "font-normal text-slate-500"}`}>
                    {value || missing}
                  </span>
                  <span className="mt-2 block text-base text-slate-600">{note}</span>
                </span>
              </Card>
            </div>
          );
        })}
      </div>
      {CONTACT.mapEmbed && (
        <iframe
          src={CONTACT.mapEmbed}
          title="Four Lines on the map"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="mt-2.5 h-[clamp(300px,32cqw,520px)] w-full rounded-lg border-0 bg-[#e3e8f0]"
        />
      )}
    </section>
  );
}
