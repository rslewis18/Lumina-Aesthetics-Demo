"use client";

import { FormEvent, useState } from "react";

const treatmentOptions = [
  "Wrinkle relaxers",
  "Dermal fillers",
  "Laser hair removal",
  "Facial treatment",
  "Microneedling",
  "Chemical peel",
  "Skin tightening",
  "Weight-management consultation",
  "Not sure yet",
];

export function ConsultationForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const requiredValues = [
      data.get("name"),
      data.get("email"),
      data.get("phone"),
      data.get("treatment"),
      data.get("contactMethod"),
      data.get("consent"),
    ];

    if (requiredValues.some((value) => !value)) {
      setStatus("error");
      return;
    }

    setStatus("success");
    form.reset();
  }

  return (
    <form className="consultation-form" onSubmit={handleSubmit} noValidate>
      <label>
        Name
        <input name="name" type="text" placeholder="Your name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" placeholder="you@example.com" required />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" placeholder="(555) 123-4567" required />
      </label>
      <label>
        Treatment interest
        <select name="treatment" defaultValue="" required>
          <option value="" disabled>
            Select a treatment
          </option>
          {treatmentOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <fieldset>
        <legend>Preferred contact method</legend>
        <label>
          <input type="radio" name="contactMethod" value="phone" required />
          Phone
        </label>
        <label>
          <input type="radio" name="contactMethod" value="email" />
          Email
        </label>
        <label>
          <input type="radio" name="contactMethod" value="text" />
          Text
        </label>
      </fieldset>
      <label className="form-full">
        Optional message
        <textarea
          name="message"
          rows={4}
          placeholder="Tell us about your goals, timing, or questions."
        />
      </label>
      <label className="consent-row form-full">
        <input type="checkbox" name="consent" value="yes" required />
        <span>
          I understand this is a fictional demo form and not a medical request.
          In a real site, Lumina would contact me using the information provided.
        </span>
      </label>
      <button className="button button-primary form-full" type="submit">
        Request Consultation
      </button>
      {status === "success" && (
        <p className="form-success form-full" role="status">
          Demo success state: your consultation request would be routed to the
          clinic team in a live implementation.
        </p>
      )}
      {status === "error" && (
        <p className="form-error form-full" role="alert">
          Please complete the required fields and consent checkbox.
        </p>
      )}
    </form>
  );
}
