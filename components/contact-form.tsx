"use client";
import { useEffect, useRef, useState } from "react";
import { pillars, site } from "@/content/site";
import { LinkedInLink } from "./contact-links";

type Field = "name" | "email" | "message";
const topics = ["A job", "A contract", "A project", "Something else"];
const valid: Record<Field, (v: string) => boolean> = {
  name: (v) => !!v.trim(), email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), message: (v) => v.trim().length >= 10,
};
const trouble: Record<Field, string> = { name: "Enter your name.", email: "Enter a complete email address, with an @ and a domain.", message: "Write a message of at least 10 characters." };
const blank = { name: "", email: "", company: "", message: "" };

/** A first draft the visitor can edit, built only from what they tapped. */
const starter = (topic: string, help: string[]) => {
  const about = { "A job": "I am hiring and would like to talk to you about a role.", "A contract": "I have contract work and would like to know if you are available.", "A project": "I have a project and would like to talk about how you could support it." }[topic] ?? "I came across your portfolio and would like to get in touch.";
  const list = help.map((h) => h.toLowerCase()), need = list.length ? ` I am looking for help with ${list.length > 1 ? `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}` : list[0]}.` : "";
  return `Hello Victory,\n\n${about}${need}\n\n`;
};

/** The contact form is a letter. It is stamped as it is filled in, and folds into its envelope once it has really been sent. */
export function ContactForm() {
  const [v, setV] = useState(blank), [topic, setTopic] = useState(""), [help, setHelp] = useState<string[]>([]);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle"), [problem, setProblem] = useState("");
  const started = useRef(0), box = useRef<HTMLTextAreaElement>(null), auto = useRef("");
  const done = (Object.keys(valid) as Field[]).filter((k) => valid[k](v[k])).length;

  // The page gets shorter once the letter is sent, so bring the confirmation into view
  const posted = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state === "sent") { posted.current?.scrollIntoView({ block: "center", behavior: "instant" }); posted.current?.focus({ preventScroll: true }); } }, [state]);

  const put = (k: keyof typeof blank, value: string) => { setV((o) => ({ ...o, [k]: value })); if (k in valid && errors[k as Field] && valid[k as Field](value)) setErrors((o) => ({ ...o, [k]: undefined })); };
  const draft = () => { const text = starter(topic, help); auto.current = text; put("message", text); box.current?.focus(); requestAnimationFrame(() => { if (document.activeElement === box.current) box.current?.setSelectionRange(text.length, text.length); }); };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget, next: typeof errors = {};
    (Object.keys(valid) as Field[]).forEach((k) => { if (!valid[k](v[k])) next[k] = trouble[k]; });
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) { (form.elements.namedItem(first) as HTMLElement).focus(); return; }
    setState("sending");
    let error = "The message was not sent. Check your connection and try again.";
    try {
      const website = (form.elements.namedItem("website") as HTMLInputElement).value;
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, topic, help, website, elapsed: started.current ? Date.now() - started.current : 0 }) });
      if (res.ok) { setState("sent"); return; }
      if (res.status === 429) error = "Too many messages from this connection. Try again in 10 minutes."; // the firewall answers in its own format
      else { const reply = (await res.json()).error; if (typeof reply === "string") error = reply; }
    } catch { /* keep the connection message */ }
    setProblem(error);
    setState("failed");
  }

  if (state === "sent") return (
    <div className="posted" ref={posted} tabIndex={-1}>
      <div className="mailer" aria-hidden="true"><div className="env"><i className="env-back" /><i className="env-flap" /><div className="env-letter"><i /><i /><i /></div><i className="env-front" /><i className="env-seal" /></div></div>
      <div className="notice good" role="status">
        <h2>Message sent</h2>
        <p>Thank you, {v.name.trim().split(/\s+/)[0]}. Your letter is on its way to my inbox, and I will reply to {v.email.trim()}.</p>
        <button className="button dark" onClick={() => { started.current = 0; setV(blank); setTopic(""); setHelp([]); setState("idle"); }}>Write another message</button>
      </div>
    </div>
  );

  const field = (id: Field) => ({ id, name: id, required: true, value: v[id], "aria-invalid": !!errors[id], "aria-describedby": errors[id] ? `${id}-error` : undefined });
  const error = (id: Field) => errors[id] && <p className="field-error" id={`${id}-error`}>{errors[id]}</p>;
  const tick = (id: Field) => <svg className={`tick${valid[id](v[id]) ? " on" : ""}`} viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M5 12.5l4.6 4.6L19 7.5" /></svg>;
  return (
    <form onSubmit={submit} onFocus={() => { started.current ||= Date.now(); }} onPointerDown={() => { started.current ||= Date.now(); }} noValidate className={`letter${state === "sending" ? " sending" : ""}`}>
      <div className="letter-top">
        <p><span>To</span><strong>{site.name}</strong></p>
        <div className="stamp" style={{ "--done": done } as React.CSSProperties} aria-hidden="true"><svg viewBox="0 0 80 96"><rect className="stamp-bg" x="4" y="4" width="72" height="88" />{[0, 1, 2].map((i) => <path key={i} className={i < done ? "on" : ""} pathLength="1" d={`M10 ${30 + i * 18}C26 ${10 + i * 30} 34 ${70 - i * 20} 46 ${34 + i * 14}S62 ${34 + i * 14} 70 ${34 + i * 14}`} />)}<g className={done === 3 ? "mark on" : "mark"}><circle cx="24" cy="70" r="21" /><path d="M14 70h20M24 60v20" /></g></svg></div>
      </div>
      <fieldset><legend>What is this about?</legend><div className="chips">{topics.map((t) => <label key={t}><input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} /><span>{t}</span></label>)}</div></fieldset>
      <fieldset><legend>Where could I help?</legend><div className="chips">{pillars.map((p) => <label key={p.title}><input type="checkbox" name="help" value={p.title} checked={help.includes(p.title)} onChange={() => setHelp(help.includes(p.title) ? help.filter((h) => h !== p.title) : [...help, p.title])} /><span>{p.title}</span></label>)}</div></fieldset>
      <div className="letter-pair">
        <div className="line"><label htmlFor="name">Your name</label><input {...field("name")} onChange={(e) => put("name", e.target.value)} autoComplete="name" maxLength={100} />{tick("name")}{error("name")}</div>
        <div className="line"><label htmlFor="email">Email address</label><input {...field("email")} onChange={(e) => put("email", e.target.value)} type="email" autoComplete="email" maxLength={200} />{tick("email")}{error("email")}</div>
      </div>
      <div className="line"><label htmlFor="company">Organisation (optional)</label><input id="company" name="company" value={v.company} onChange={(e) => put("company", e.target.value)} autoComplete="organization" maxLength={150} /></div>
      <div className="line"><div className="line-head"><label htmlFor="message">Message</label>{(!v.message.trim() || v.message === auto.current) && <button type="button" onClick={draft}>{v.message ? "Update the starter" : "Start it for me"}</button>}</div><textarea ref={box} {...field("message")} onChange={(e) => put("message", e.target.value)} rows={7} maxLength={5000} />{tick("message")}{error("message")}</div>
      <div className="trap" aria-hidden="true"><label htmlFor="website">Leave this empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
      {state === "failed" && <div className="notice bad" role="alert"><p>{problem} You can also reach me by {site.email ? <a href={`mailto:${site.email}`}>email</a> : <LinkedInLink>LinkedIn message</LinkedInLink>}.</p></div>}
      <div className="letter-foot"><button className="button dark send" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.2L21 3l-6.2 18-3.4-7.4z" /></svg></button><p className="small" aria-hidden="true">{done === 3 ? "Stamped and ready to send" : `${done} of 3 needed details filled in`}</p></div>
    </form>
  );
}
