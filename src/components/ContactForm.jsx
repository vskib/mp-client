import { useState } from "react";
import { Send } from "lucide-react";

const api = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");

// Limits match the server's validation in contactController.js.
const fields = [
  { name: "name", label: "Name", type: "text", min: 2, max: 80, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", max: 120, autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text", min: 3, max: 120 },
  { name: "message", label: "Message", min: 10, max: 2000, multiline: true },
];

const input =
  "mt-[0.4rem] w-[100%] rounded-[0.9rem] border-[1px] border-white/10 bg-bg/70 px-[1rem] py-[0.7rem] text-[1rem] text-white transition-colors focus:border-brand focus:outline-none aria-[invalid=true]:border-red-400";

export default function ContactForm() {
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null); // { ok, message }
  const [errors, setErrors] = useState({});

  // No API address configured: the email and social links still work.
  if (!api) return null;

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setResult(null);
    setErrors({});
    try {
      const res = await fetch(`${api}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        // Generous: a sleeping free-tier server can take about a minute to wake.
        signal: AbortSignal.timeout?.(90000),
      });
      const data = await res.json();
      if (res.ok && data.success) form.reset();
      else setErrors(data.errors || {});
      setResult({ ok: res.ok && data.success, message: data.message });
    } catch {
      setResult({
        ok: false,
        message: "Couldn't send your message. Please try again, or email me.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="relative mt-[2.5rem] border-t-[1px] border-white/10 pt-[2.5rem] lg:mt-[3rem] lg:pt-[3rem]"
    >
      <h3 className="font-display text-[1.5rem] font-semibold">
        Or send a message here
      </h3>
      <div className="mt-[1.25rem] grid gap-[1rem] md:grid-cols-2">
        {fields.map((f) => {
          const props = {
            id: `contact-${f.name}`,
            name: f.name,
            required: true,
            minLength: f.min,
            maxLength: f.max,
            autoComplete: f.autoComplete,
            "aria-invalid": !!errors[f.name],
            "aria-describedby": errors[f.name] ? `contact-${f.name}-error` : undefined,
            className: input,
          };
          return (
            <div
              key={f.name}
              className={f.multiline || f.name === "subject" ? "md:col-span-2" : ""}
            >
              <label htmlFor={props.id} className="text-[0.85rem] text-muted">
                {f.label}
              </label>
              {f.multiline ? (
                <textarea {...props} rows={5} />
              ) : (
                <input {...props} type={f.type} />
              )}
              {errors[f.name] && (
                <p id={`contact-${f.name}-error`} className="mt-[0.35rem] text-[0.8rem] text-red-300">
                  {errors[f.name]}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Honeypot: people never see it, bots fill it in. */}
      <div aria-hidden className="hidden">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-[1.5rem] flex flex-wrap items-center gap-[1rem]">
        <button
          type="submit"
          disabled={sending}
          className="btn btn-primary disabled:cursor-wait disabled:opacity-60"
        >
          <Send size={18} aria-hidden />
          {sending ? "Sending…" : "Send message"}
        </button>
        <p
          role="status"
          className={`text-[0.9rem] ${result?.ok ? "text-brand2" : "text-red-300"}`}
        >
          {result?.message}
        </p>
      </div>
    </form>
  );
}
