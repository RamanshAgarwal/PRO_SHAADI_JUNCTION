"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@vercel/analytics";
import { services, site, type ServiceSlug } from "@/lib/site";
import { Checkbox, describedBy, Field, Input, Select, Textarea } from "./fields";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";

/**
 * Interactive Enquiry Form (Client Component — 2nd of 3 permitted islands).
 *
 * • Fields: name, phone, service, optional message, unticked consent checkbox.
 * • Spam protection: hidden honeypot (`website`) + mount-to-submit `elapsedMs`.
 * • Submits JSON to POST /api/enquiry; never renders user input as HTML.
 */

interface FieldErrors {
  name?: string;
  phone?: string;
  service?: string;
  message?: string;
  consent?: string;
}

type Status = "idle" | "submitting" | "success" | "error";

export function EnquiryForm({
  variant = "short",
  defaultService,
  idPrefix = "enquiry",
}: {
  variant?: "short" | "advanced";
  defaultService?: ServiceSlug;
  idPrefix?: string;
}) {
  const pathname = usePathname() || "/";
  const mountedAtRef = useRef<number>(0);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>(defaultService ?? "");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  const id = (field: string) => `${idPrefix}-${field}`;
  const advanced = variant === "advanced";

  function validateClient(): FieldErrors {
    const next: FieldErrors = {};
    const cleanName = name.trim();
    if (cleanName.length < 2 || cleanName.length > 80) {
      next.name = "Please enter your name (2–80 characters).";
    }
    const digits = phone.replace(/\D/g, "");
    const tenDigit =
      digits.length === 12 && digits.startsWith("91")
        ? digits.slice(2)
        : digits.length === 11 && digits.startsWith("0")
          ? digits.slice(1)
          : digits;
    if (!/^[6-9]\d{9}$/.test(tenDigit)) {
      next.phone = "Please enter a valid 10-digit Indian mobile number.";
    }
    if (!services.some((s) => s.slug === service)) {
      next.service = "Please choose a service.";
    }
    if (message.trim().length > 1000) {
      next.message = "Message must be 1000 characters or fewer.";
    }
    if (!consent) {
      next.consent = "Please agree to the Privacy Policy before submitting.";
    }
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback("");

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus("error");
      setFeedback("Please review the highlighted fields and try again.");
      return;
    }

    setErrors({});
    setStatus("submitting");

    const elapsedMs = Math.max(0, Date.now() - mountedAtRef.current);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          service,
          message: message.trim(),
          consent,
          pageUrl: pathname,
          elapsedMs,
          website,
        }),
      });

      const payload = (await res.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      } | null;

      if (res.ok && payload?.ok) {
        try {
          track("enquiry_submitted", { service, pageUrl: pathname });
        } catch {
          // Analytics active on Vercel only
        }
        setStatus("success");
        setFeedback(
          payload.message ??
            "Thank you. Your enquiry has been received and our team will get in touch soon.",
        );
        setName("");
        setPhone("");
        setService(defaultService ?? "");
        setMessage("");
        setConsent(false);
        setWebsite("");
        mountedAtRef.current = Date.now();
        return;
      }

      setStatus("error");
      if (payload?.fieldErrors) {
        setErrors(payload.fieldErrors);
      }
      setFeedback(
        payload?.error ?? "We could not submit your enquiry right now. Please try again shortly.",
      );
    } catch {
      setStatus("error");
      setFeedback("Network error while sending your enquiry. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-card border border-success/30 bg-success/5 p-6 sm:p-8"
      >
        <div className="flex items-start gap-4">
          <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-success text-ivory">
            <CheckIcon size={22} />
          </span>
          <div>
            <p className="font-serif text-h3 text-ink">Enquiry received</p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{feedback}</p>
            <Button
              variant="secondary"
              size="sm"
              className="mt-6"
              onClick={() => {
                setStatus("idle");
                setFeedback("");
                mountedAtRef.current = Date.now();
              }}
            >
              Send another enquiry
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const busy = status === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate aria-describedby={feedback ? id("feedback") : undefined} className="grid gap-5 sm:grid-cols-2">
      {/* Hidden honeypot field for spam protection */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={id("website")}>Website</label>
        <input
          id={id("website")}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <Field id={id("name")} label="Full name" required error={errors.name}>
        <Input
          id={id("name")}
          name="name"
          autoComplete="name"
          maxLength={80}
          placeholder="Your name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          invalid={Boolean(errors.name)}
          aria-describedby={describedBy(id("name"), undefined, errors.name)}
          disabled={busy}
        />
      </Field>

      <Field
        id={id("phone")}
        label="Mobile number"
        required
        hint="10-digit Indian mobile number"
        error={errors.phone}
      >
        <div className="flex">
          <span className="inline-flex min-h-12 items-center rounded-l-soft border border-r-0 border-champagne-deep/70 bg-pearl px-3 text-sm font-medium text-ink-muted">
            +91
          </span>
          <Input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={14}
            placeholder="98XXX XXXXX"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            invalid={Boolean(errors.phone)}
            aria-describedby={describedBy(id("phone"), true, errors.phone)}
            className="rounded-l-none"
            disabled={busy}
          />
        </div>
      </Field>

      <Field
        id={id("service")}
        label="Service you are interested in"
        required
        error={errors.service}
        className="sm:col-span-2"
      >
        <Select
          id={id("service")}
          name="service"
          value={service}
          onChange={(e) => {
            setService(e.target.value);
            if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
          }}
          invalid={Boolean(errors.service)}
          aria-describedby={describedBy(id("service"), undefined, errors.service)}
          disabled={busy}
        >
          <option value="" disabled>
            Select a service
          </option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </Select>
      </Field>

      <Field
        id={id("message")}
        label="Message"
        className="sm:col-span-2"
        hint={advanced ? `${message.length}/1000 characters` : undefined}
        error={errors.message}
      >
        <Textarea
          id={id("message")}
          name="message"
          maxLength={1000}
          rows={advanced ? 6 : 3}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          invalid={Boolean(errors.message)}
          placeholder={
            advanced
              ? "Share anything that helps — for example the wedding month, city, approximate guest count, or what you are looking for in a match."
              : "Tell us briefly what you are looking for"
          }
          aria-describedby={describedBy(id("message"), advanced, errors.message)}
          disabled={busy}
        />
      </Field>

      <Checkbox
        id={id("consent")}
        name="consent"
        checked={consent}
        onChange={(e) => {
          setConsent(e.target.checked);
          if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
        }}
        invalid={Boolean(errors.consent)}
        error={errors.consent}
        disabled={busy}
        className="sm:col-span-2"
        label={
          <>
            I agree to {site.name} storing these details and contacting me about my enquiry, as
            described in the{" "}
            <Link
              href={site.legal.privacyPolicyHref}
              className="font-semibold text-burgundy underline underline-offset-2"
            >
              Privacy Policy
            </Link>
            .
          </>
        }
      />

      {feedback && status === "error" ? (
        <p
          id={id("feedback")}
          role="alert"
          className="rounded-soft border border-error/25 bg-error/5 px-4 py-3 text-sm font-medium text-error sm:col-span-2"
        >
          {feedback}
        </p>
      ) : null}

      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={busy} className="w-full sm:w-auto">
          {busy ? "Sending Enquiry..." : "Send Enquiry"}
        </Button>
      </div>
    </form>
  );
}
