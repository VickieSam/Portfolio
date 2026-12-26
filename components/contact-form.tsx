"use client";
import { useRef, useState } from "react";
import { site } from "@/content/site";
import { LinkedInLink } from "./contact-links";

type Field = "name" | "email" | "message";

export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [problem, setProblem] = useState("");
  const started = useRef(0);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const next: typeof errors = {};
    if (!data.name.trim()) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) next.email = "Enter a complete email address, with an @ and a domain.";
    if (data.message.trim().length < 10) next.message = "Write a message of at least 10 characters.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) { (form.elements.namedItem(first) as HTMLElement).focus(); return; }
    setState("sending");
    let error = "The message was not sent. Check your connection and try again.";
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, elapsed: started.current ? Date.now() - started.current : 0 }) });
      if (res.ok) { setState("sent"); return; }
      error = (await res.json()).error || error;
    } catch { /* keep the connection message */ }
    setProblem(error);
    setState("failed");
  }

  if (state === "sent") return (
    <div className="notice good" role="status">
      <h2>Message sent</h2>
      <p>Your message is on its way to my inbox. I will reply to the email address you gave.</p>
      <button className="button dark" onClick={() => { started.current = 0; setState("idle"); }}>Send another message</button>
    </div>
  );

  const field = (id: Field) => ({ id, name: id, required: true, "aria-invalid": !!errors[id], "aria-describedby": errors[id] ? `${id}-error` : undefined });
  const error = (id: Field) => errors[id] && <p className="field-error" id={`${id}-error`}>{errors[id]}</p>;
  return (
    <form onSubmit={submit} onFocus={() => { started.current ||= Date.now(); }} noValidate className="contact-form">
      <div><label htmlFor="name">Your name</label><input {...field("name")} autoComplete="name" maxLength={100} />{error("name")}</div>
      <div><label htmlFor="email">Email address</label><input {...field("email")} type="email" autoComplete="email" maxLength={200} />{error("email")}</div>
      <div><label htmlFor="company">Organisation (optional)</label><input id="company" name="company" autoComplete="organization" maxLength={150} /></div>
      <div><label htmlFor="message">Message</label><textarea {...field("message")} rows={7} maxLength={5000} />{error("message")}</div>
      <div className="trap" aria-hidden="true"><label htmlFor="website">Leave this empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
      {state === "failed" && <div className="notice bad" role="alert"><p>{problem} You can also reach me by {site.email ? <a href={`mailto:${site.email}`}>email</a> : <LinkedInLink>LinkedIn message</LinkedInLink>}.</p></div>}
      <button className="button gold" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
