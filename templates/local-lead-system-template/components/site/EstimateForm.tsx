"use client";

import { useState } from "react";
import { business } from "@/config/business";
import { Button } from "@/components/ui/Button";

const fieldClassName =
  "mt-1 w-full rounded-lg border border-line bg-surface px-3 py-3 text-base text-ink placeholder:text-muted focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";

/**
 * PREVIEW estimate form. Required phone. Mailto when the brief has an email;
 * otherwise a no-op stub. No Stripe, no Factory, no live CRM write.
 */
export function EstimateForm() {
  const [status, setStatus] = useState<"idle" | "done">("idle");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const service = String(data.get("service_requested") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (business.email) {
      const body = [
        `Name: ${name}`,
        `Phone: ${phone}`,
        email ? `Email: ${email}` : null,
        service ? `Service: ${service}` : null,
        message ? `Message: ${message}` : null,
        "",
        "(Sent from a Laine Industries Website Rescue PREVIEW — not a live intake.)",
      ]
        .filter(Boolean)
        .join("\n");

      window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(
        `Estimate request — ${business.name}`,
      )}&body=${encodeURIComponent(body)}`;
    }

    setStatus("done");
  }

  if (status === "done") {
    return (
      <div className="rounded-xl border border-line bg-surface2 p-6 text-center">
        <h3 className="text-lg font-semibold text-ink">Preview form only</h3>
        <p className="mt-2 text-sm text-muted">
          This mock does not save leads or charge anyone.
          {business.email
            ? " If your mail app opened, that message would go to the address in the brief."
            : " There is no public email in the brief, so nothing was sent."}{" "}
          To reach the shop, call{" "}
          <a href={`tel:${business.phoneTel}`} className="font-medium text-brand">
            {business.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <p className="text-xs text-faint">
        PREVIEW stub — not live billing or Factory intake. Phone is required.
      </p>
      <Field label="Name" name="name" required />
      <Field label="Phone" name="phone" type="tel" required autoComplete="tel" />
      <Field label="Email" name="email" type="email" autoComplete="email" />
      <div>
        <label htmlFor="service_requested" className="block text-sm font-medium text-ink">
          Service needed
        </label>
        <select
          id="service_requested"
          name="service_requested"
          className={fieldClassName}
          defaultValue=""
        >
          <option value="" disabled>
            Select a service…
          </option>
          {business.services.map((s) => (
            <option key={s.title} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Other">Other</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-ink">
          How can we help?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className={fieldClassName}
          placeholder="Project notes and timing…"
        />
      </div>
      <Button type="submit" className="min-h-12 w-full text-stone-950">
        {business.ctaSecondary ?? "Request estimate"}
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-ink">
        {label}
        {required ? <span className="text-red-400"> *</span> : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className={fieldClassName}
      />
    </div>
  );
}
