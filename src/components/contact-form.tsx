"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { captureAttribution } from "@/lib/attribution";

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
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          propertyType: data.get("propertyType"),
          zip: data.get("zip"),
          urgency: data.get("urgency"),
          attribution: captureAttribution(),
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
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      ) : null}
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
