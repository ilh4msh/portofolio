"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { limits, parseContact, topics, type Errors } from "@/lib/contact";
import { ContactOwl } from "./contact-owl";
import { Button } from "./ui";

const fields = [
  { key: "name", label: "Name", placeholder: "Your full name" },
  { key: "email", label: "Email", placeholder: "name@example.com" },
  {
    key: "message",
    label: "Message",
    placeholder:
      "Tell me about the role, your project, or a question you have in mind.",
  },
] as const;

type Field = (typeof fields)[number]["key"];
const hints: Record<Field, string> = {
  name: "Your name?",
  email: "Check your email",
  message: "Your message?",
};

function focusInvalidField(form: HTMLFormElement, key: Field) {
  const field = form.querySelector<HTMLElement>("#" + key)!;
  field.focus({ preventScroll: true });
  // Measure after React has inserted the validation messages. Keep the field
  // in view first if there isn't room for both it and the owl's hint.
  requestAnimationFrame(() => {
    if (!field.isConnected) return;
    const top = form.getBoundingClientRect().top;
    const bottom = (
      form.querySelector("#" + key + "-error") ?? field
    ).getBoundingClientRect().bottom;
    const viewport = window.visualViewport?.height ?? window.innerHeight;
    const inset =
      parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) +
      parseFloat(getComputedStyle(form).scrollMarginTop);
    if (bottom - top <= viewport - inset) {
      if (top < inset || bottom > viewport)
        form.scrollIntoView({ block: "start" });
    } else if (field.getBoundingClientRect().top < inset || bottom > viewport) {
      field.scrollIntoView({ block: "center" });
    }
  });
}

export function ContactForm({ emailLink }: { emailLink: string }) {
  const [topic, setTopic] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [failure, setFailure] = useState<{
    message: string;
    href: string;
  } | null>(null);
  const busy = status === "sending";
  const done = status === "done";
  const invalid = fields.find(({ key }) => errors[key]);
  const again = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (done) again.current?.focus({ preventScroll: true });
  }, [done]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || done) return;
    const form = event.currentTarget;
    setFailure(null);
    const input = Object.fromEntries(new FormData(form));
    const parsed = parseContact(input);
    if (!parsed) {
      setFailure({
        message:
          "I couldn’t process your message. Please try emailing me directly.",
        href: emailLink,
      });
      return;
    }
    if (!parsed.ok) {
      setErrors(parsed.errors);
      const first = fields.find(({ key }) => parsed.errors[key]);
      if (first) focusInvalidField(form, first.key);
      return;
    }
    setErrors({});
    setStatus("sending");
    const { name, email, message } = parsed.data;
    const draft =
      emailLink +
      "?subject=" +
      encodeURIComponent("[Portfolio] " + (topic || "New message")) +
      "&body=" +
      encodeURIComponent(message + "\n\n" + name + "\n" + email);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
        signal: AbortSignal.timeout(35000),
      });
      if (!response.ok || (await response.json()).ok !== true) {
        setFailure({
          message:
            response.status === 429
              ? "Too many requests. Please try again in a minute."
              : response.status === 503
                ? "The form is currently unavailable. Open the draft in your email app to send your message."
                : "Your message didn’t go through. Please try again or email me directly.",
          href: draft,
        });
        setStatus("idle");
        return;
      }
      setStatus("done");
      form.reset();
      setTopic("");
    } catch {
      setStatus("idle");
      setFailure({
        message:
          "I couldn’t confirm delivery. Check your connection or email me directly.",
        href: draft,
      });
    }
  }

  return (
    <form
      data-state={status}
      method="post"
      action="/api/contact"
      noValidate
      onSubmit={submit}
      className="-mt-3 scroll-mt-4 md:-mt-20"
    >
      <ContactOwl
        status={status}
        hint={invalid ? hints[invalid.key] : failure ? "Try again" : undefined}
      />
      <div
        className={
          done
            ? ""
            : "rounded-2xl bg-slate-50 p-5 text-panel shadow-xl sm:px-8 sm:py-6 lg:px-10"
        }
      >
        <fieldset
          hidden={done}
          disabled={busy || done}
          className="flex min-w-0 flex-col gap-5"
        >
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          {fields.map(({ key, label, placeholder }) => {
            const props = {
              id: key,
              name: key,
              placeholder,
              required: true,
              maxLength: limits[key],
              "aria-invalid": !!errors[key],
              "aria-describedby": errors[key] ? key + "-error" : undefined,
              className:
                "block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base leading-[26px] placeholder:text-slate-500 focus-visible:border-blue-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 aria-invalid:border-red-700",
              onChange: () => {
                if (errors[key]) setErrors({ ...errors, [key]: undefined });
                setFailure(null);
              },
            };
            return (
              <div key={key}>
                {key === "message" && (
                  <fieldset className="mb-6">
                    <legend className="mb-2 text-sm font-medium">
                      Topic{" "}
                      <span className="font-normal text-slate-600">
                        (optional)
                      </span>
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {topics.map((option) => (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={option === topic}
                          className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-medium transition-colors hover:border-panel focus-visible:outline-blue-600 aria-pressed:border-panel aria-pressed:bg-panel aria-pressed:text-white"
                          onClick={() => {
                            setTopic(topic === option ? "" : option);
                            setFailure(null);
                          }}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    <input type="hidden" name="topic" value={topic} />
                  </fieldset>
                )}
                <label className="mb-2 block text-sm font-medium" htmlFor={key}>
                  {label}
                </label>
                {key === "message" ? (
                  <textarea
                    {...props}
                    rows={4}
                    className={props.className + " resize-y"}
                  />
                ) : (
                  <input
                    {...props}
                    type={key === "email" ? "email" : "text"}
                    autoComplete={key}
                  />
                )}
                {errors[key] && (
                  <p id={key + "-error"} className="mt-1 text-sm text-red-700">
                    {errors[key]}
                  </p>
                )}
              </div>
            );
          })}
          <Button
            type="submit"
            variant="submit"
            disabled={busy}
            aria-busy={busy}
          >
            {busy && <span className="loader" aria-hidden="true" />}
            {busy ? "Sending…" : "Send message"}
          </Button>
        </fieldset>
        <p
          role="status"
          className={
            done
              ? "rounded-[2.5rem] bg-emerald-200 px-5 py-6 text-center text-emerald-950"
              : "mt-3 text-center text-sm text-slate-600"
          }
        >
          {status === "done" ? (
            <>
              <strong className="block text-xl">Message sent!</strong> Thanks
              for getting in touch.
            </>
          ) : busy ? (
            "Sending your message to Ilham…"
          ) : failure ? (
            <>
              <span className="block text-red-800">{failure.message}</span>
              <a
                className="mt-2 inline-block font-semibold text-blue-800 underline"
                href={failure.href}
              >
                Open email app
              </a>
            </>
          ) : (
            "I’ll reply to the email address you provide."
          )}
        </p>
        {done && (
          <button
            type="button"
            ref={again}
            className="button button-outline mx-auto mt-6 flex w-fit"
            onClick={(event) => {
              const form = event.currentTarget.form;
              setStatus("idle");
              requestAnimationFrame(() =>
                form?.querySelector<HTMLInputElement>("#name")?.focus(),
              );
            }}
          >
            Send another message
          </button>
        )}
      </div>
    </form>
  );
}
