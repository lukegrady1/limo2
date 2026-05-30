"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type FormState = {
  name: string;
  phone: string;
  email: string;
  serviceType: string;
  passengers: string;
  date: string;
  time: string;
  pickup: string;
  dropoff: string;
  requirements: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  serviceType: "",
  passengers: "",
  date: "",
  time: "",
  pickup: "",
  dropoff: "",
  requirements: "",
};

const serviceOptions = [
  "AIRPORT TRANSFER",
  "CORPORATE TRAVEL",
  "WEDDING & EVENTS",
  "HOURLY CHARTER",
];

// Shared Art-Deco bottom-border-only field styling
const fieldClass =
  "w-full border-b border-secondary/30 bg-transparent py-3 font-body text-base text-secondary-fixed placeholder:text-secondary/30 transition-colors duration-300 focus:border-tertiary focus:outline-none";

const labelClass =
  "mb-2 block font-label text-[10px] uppercase tracking-[0.3em] text-secondary/60";

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof FormState>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-6 border border-secondary/15 bg-surface-container-low p-10 md:p-12">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-tertiary/50 text-tertiary">
          <Check strokeWidth={1.25} className="h-6 w-6" />
        </span>
        <h3 className="font-headline text-3xl text-secondary-fixed-dim md:text-4xl">
          Thank you{form.name ? `, ${form.name}` : ""}.
        </h3>
        <p className="max-w-md font-editorial text-base leading-relaxed text-secondary/70">
          Your inquiry has been received. A member of our concierge team will be
          in touch shortly to curate the details of your journey.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(initialState);
            setSubmitted(false);
          }}
          className="font-label text-[10px] uppercase tracking-[0.3em] text-tertiary transition-colors hover:text-secondary-fixed"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
      {/* Name */}
      <div>
        <label htmlFor="name" className={labelClass}>
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="JULIAN VANCE"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          className={fieldClass}
        />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className={labelClass}>
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          placeholder="+1 (555) 000-0000"
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
          className={fieldClass}
        />
      </div>

      {/* Email Address — full width */}
      <div className="md:col-span-2">
        <label htmlFor="email" className={labelClass}>
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="CONCIERGE@AETHERLUXE.COM"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          className={fieldClass}
        />
      </div>

      {/* Service Type */}
      <div>
        <label htmlFor="serviceType" className={labelClass}>
          Service Type
        </label>
        <select
          id="serviceType"
          name="serviceType"
          required
          value={form.serviceType}
          onChange={(e) => update("serviceType", e.target.value)}
          className={cn(
            fieldClass,
            "appearance-none bg-[length:0.75rem] bg-[right_center] bg-no-repeat pr-6",
            form.serviceType === "" && "text-secondary/30",
          )}
        >
          <option value="" disabled>
            SELECT SERVICE
          </option>
          {serviceOptions.map((opt) => (
            <option key={opt} value={opt} className="bg-surface-container text-secondary-fixed">
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Passengers */}
      <div>
        <label htmlFor="passengers" className={labelClass}>
          Passengers
        </label>
        <input
          id="passengers"
          name="passengers"
          type="number"
          min={1}
          max={14}
          placeholder="1-4"
          value={form.passengers}
          onChange={(e) => update("passengers", e.target.value)}
          className={fieldClass}
        />
      </div>

      {/* Date */}
      <div>
        <label htmlFor="date" className={labelClass}>
          Date
        </label>
        <input
          id="date"
          name="date"
          type="date"
          required
          value={form.date}
          onChange={(e) => update("date", e.target.value)}
          className={cn(fieldClass, "[color-scheme:dark]")}
        />
      </div>

      {/* Time */}
      <div>
        <label htmlFor="time" className={labelClass}>
          Time
        </label>
        <input
          id="time"
          name="time"
          type="time"
          required
          value={form.time}
          onChange={(e) => update("time", e.target.value)}
          className={cn(fieldClass, "[color-scheme:dark]")}
        />
      </div>

      {/* Pickup Location */}
      <div>
        <label htmlFor="pickup" className={labelClass}>
          Pickup Location
        </label>
        <input
          id="pickup"
          name="pickup"
          type="text"
          required
          placeholder="STREET, CITY, ZIP"
          value={form.pickup}
          onChange={(e) => update("pickup", e.target.value)}
          className={fieldClass}
        />
      </div>

      {/* Drop-off Location */}
      <div>
        <label htmlFor="dropoff" className={labelClass}>
          Drop-off Location
        </label>
        <input
          id="dropoff"
          name="dropoff"
          type="text"
          required
          placeholder="STREET, CITY, ZIP"
          value={form.dropoff}
          onChange={(e) => update("dropoff", e.target.value)}
          className={fieldClass}
        />
      </div>

      {/* Special Requirements — full width */}
      <div className="md:col-span-2">
        <label htmlFor="requirements" className={labelClass}>
          Special Requirements
        </label>
        <textarea
          id="requirements"
          name="requirements"
          rows={3}
          placeholder="CHAMPAGNE, CHILD SEAT, ETC."
          value={form.requirements}
          onChange={(e) => update("requirements", e.target.value)}
          className={cn(fieldClass, "resize-none")}
        />
      </div>

      {/* Submit */}
      <div className="md:col-span-2 mt-4">
        <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
          Book Now
        </Button>
      </div>
    </form>
  );
}
