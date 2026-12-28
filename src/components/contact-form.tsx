"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { captureAttribution } from "@/lib/attribution";

const useNetlifyForms = process.env.NEXT_PUBLIC_LEAD_PROVIDER === "netlify";

export function ContactForm({ pagePath }: { pagePath?: string }) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const attribution = captureAttribution();
      const netlifyBody = new URLSearchParams({
        "form-name": "north-shore-jetting-inquiry",
        name: String(data.get("name") || ""),
        phone: String(data.get("phone") || ""),
        email: String(data.get("email") || ""),
        propertyType: String(data.get("propertyType") || ""),
        zip: String(data.get("zip") || ""),
        urgency: String(data.get("urgency") || ""),
        message: String(data.get("message") || ""),
        company: String(data.get("company") || ""),
        pagePath: pagePath || "/",
        landingPath: attribution.landingPath,
        utmSource: attribution.utmSource || "",
        utmMedium: attribution.utmMedium || "",
        utmCampaign: attribution.utmCampaign || "",
      });
      const res = useNetlifyForms
        ? await fetch("/lead-form.html", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: netlifyBody.toString(),
          })
        : await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          propertyType: data.get("propertyType"),
          zip: data.get("zip"),
          urgency: data.get("urgency"),
          attribution,
          message: data.get("message"),
          company: data.get("company"),
          pagePath: pagePath || "/",
        }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(body?.error || "Something went wrong. Please call us.");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-lg border border-sky-200 bg-sky-50 px-5 py-6 text-[oklch(0.3_0.05_230)]"
      >
        <p className="font-heading text-xl font-semibold">Message received</p>
        <p className="mt-2 text-sm leading-relaxed">
          Thanks — we will follow up shortly. For urgent backups, call us now so
          we can triage faster.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <p className="text-sm text-[oklch(0.42_0.03_235)]">
        For an urgent backup or if you prefer phone service, call{" "}
        <a href="tel:+18474091362" className="font-semibold underline">(847) 409-1362</a>.
        You can also <a href="https://www.dpsplumber.com/schedule-service?utm_source=northshorejetting&utm_medium=referral&utm_campaign=booking" className="underline">book through our main DPS website</a>.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required autoComplete="name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
          />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="propertyType">Property type</Label>
          <select
            id="propertyType"
            name="propertyType"
            className="border-input bg-background h-9 w-full rounded-md border px-3 text-sm"
            defaultValue="residential"
          >
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="zip">Service ZIP code</Label>
          <Input id="zip" name="zip" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{5}" maxLength={5} placeholder="60062" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="urgency">When do you need service?</Label>
          <select id="urgency" name="urgency" className="border-input bg-background h-9 w-full rounded-md border px-3 text-sm" defaultValue="planned">
            <option value="planned">Planning / consultation</option>
            <option value="soon">Within the next few days</option>
            <option value="urgent">Active backup / urgent</option>
          </select>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">How can we help?</Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Describe the drain issue, property address, and preferred time to talk."
        />
      </div>
      {/* Honeypot */}
      <div className="absolute -left-[9999px] opacity-0" aria-hidden>
        <Label htmlFor="company">Company</Label>
        <Input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      {status === "error" ? (
        <div role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-800">
          <p>{error}</p>
          <p className="mt-2">Please <a href="tel:+18474091362" className="font-semibold underline">call us</a> or <a href="https://www.dpsplumber.com/schedule-service?utm_source=northshorejetting&utm_medium=referral&utm_campaign=booking" className="underline">request service on the DPS website</a>. Your form entries are still here.</p>
        </div>
      ) : null}
      <p className="text-xs text-[oklch(0.42_0.03_235)]">We use the contact details you provide to respond to your service request. Please do not include payment information.</p>
      <Button
        type="submit"
        size="lg"
        disabled={status === "loading"}
        className="bg-[oklch(0.35_0.08_230)] text-white hover:bg-[oklch(0.3_0.08_230)]"
      >
        {status === "loading" ? "Sending…" : "Request free consultation"}
      </Button>
    </form>
  );
}
