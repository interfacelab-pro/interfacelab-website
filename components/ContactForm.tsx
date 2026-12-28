"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CopyButton } from "@/components/CopyButton";
import { Icon } from "@/components/icons";
import { useWords } from "@/components/Words";
import type { form as englishForm } from "@/content/en/shared";
import type { Language } from "@/lib/languages";
import { colon } from "@/lib/typography";

/** Longer mailto addresses are cut off by some mail programs. */
const MAX_ADDRESS_LENGTH = 1900;

type FormWords = typeof englishForm;
type ErrorField = keyof FormWords["errors"];
type Result = { text: string; tooLong: boolean; attempt: number };

function FieldHint({ id, text }: { id: string; text: string }) {
  return (
    <p className="field-hint" id={id}>
      {text}
    </p>
  );
}

function FieldError({ id, text }: { id: string; text: string }) {
  return (
    <p className="field-error" id={id}>
      <Icon name="info" />
      {text}
    </p>
  );
}

export function ContactForm({ form, email, language }: { form: FormWords; email: string; language: Language }) {
  const buttons = useWords();
  const formRef = useRef<HTMLFormElement>(null);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const [errors, setErrors] = useState<ErrorField[]>([]);
  /** Read out when focus is already in the first wrong field, so nothing else announces the error. */
  const [announcement, setAnnouncement] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const { fields } = form;

  useEffect(() => {
    const element = formRef.current;
    if (!element) return;
    // Own messages replace the browser's as soon as JavaScript runs.
    element.noValidate = true;
    const offer = new URLSearchParams(window.location.search).get("offer");
    const topic = element.elements.namedItem("topic");
    if (topic instanceof HTMLSelectElement && fields.topic.options.some((option) => option.value === offer)) {
      topic.value = offer ?? "";
    }
  }, [fields.topic.options]);

  useEffect(() => {
    if (result) resultHeading.current?.focus();
  }, [result]);

  const clearErrorWhenValid = (field: ErrorField, value: string) => {
    if (value.trim()) setErrors((current) => current.filter((name) => name !== field));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (name: string) => String(data.get(name) ?? "").trim();
    const message = read("message").replace(/\r?\n/g, "\r\n");

    const invalid = (["name", "message"] as const).filter((name) => !read(name));
    setErrors(invalid);
    // A changing last character makes a repeated message count as new.
    setAnnouncement((previous) =>
      invalid.length ? invalid.map((name) => form.errors[name]).join(" ") + (previous.endsWith("\u00a0") ? "" : "\u00a0") : "",
    );
    if (invalid[0]) {
      const first = event.currentTarget.elements.namedItem(invalid[0]);
      if (first instanceof HTMLElement) first.focus();
      return;
    }

    const topicValue = read("topic");
    const topic = topicValue ? fields.topic.options.find((option) => option.value === topicValue)?.label : "";
    const subjectDetail = [topic, read("organisation")].filter(Boolean).join(", ");
    const subject = subjectDetail ? `${form.mail.subject}${colon(language)} ${subjectDetail}` : form.mail.subject;
    const lines = [
      [form.mail.name, read("name")],
      [form.mail.organisation, read("organisation")],
      [form.mail.topic, topic],
      [form.mail.deadline, read("deadline")],
    ]
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}${colon(language)} ${value}`);
    const body = [...lines, "", message].join("\r\n");

    const base = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
    const full = `${base}&body=${encodeURIComponent(body)}`;
    const tooLong = full.length > MAX_ADDRESS_LENGTH;
    window.location.href = tooLong ? base : full;
    setResult((previous) => ({
      text: `${subject}\n\n${body.replace(/\r\n/g, "\n")}`,
      tooLong,
      attempt: (previous?.attempt ?? 0) + 1,
    }));
  };

  const nameError = errors.includes("name");
  const messageError = errors.includes("message");

  return (
    <>
      <form
        className="form"
        ref={formRef}
        action={`mailto:${email}`}
        method="post"
        encType="text/plain"
        onSubmit={onSubmit}
      >
        <p className="form-required">{form.requiredHint}</p>
        <p className="visually-hidden" role="status">
          {announcement}
        </p>

        <div className="field">
          <label className="field-label" htmlFor="field-name">
            {fields.name.label}
          </label>
          {nameError ? <FieldError id="error-name" text={form.errors.name} /> : null}
          <input
            className="field-control"
            id="field-name"
            name="name"
            type="text"
            autoComplete={fields.name.autocomplete}
            required
            aria-invalid={nameError || undefined}
            aria-describedby={nameError ? "error-name" : undefined}
            onChange={(event) => clearErrorWhenValid("name", event.target.value)}
          />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="field-organisation">
            {fields.organisation.label} <span className="field-optional">{form.optional}</span>
          </label>
          <input
            className="field-control"
            id="field-organisation"
            name="organisation"
            type="text"
            autoComplete={fields.organisation.autocomplete}
          />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="field-topic">
            {fields.topic.label} <span className="field-optional">{form.optional}</span>
          </label>
          <span className="field-select">
            <select className="field-control" id="field-topic" name="topic">
              {fields.topic.options.map((option) => (
                <option value={option.value} key={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" className="field-select-icon" />
          </span>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="field-deadline">
            {fields.deadline.label} <span className="field-optional">{form.optional}</span>
          </label>
          <FieldHint id="hint-deadline" text={fields.deadline.hint} />
          <input
            className="field-control"
            id="field-deadline"
            name="deadline"
            type="text"
            aria-describedby="hint-deadline"
          />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="field-message">
            {fields.message.label}
          </label>
          <FieldHint id="hint-message" text={fields.message.hint} />
          {messageError ? <FieldError id="error-message" text={form.errors.message} /> : null}
          <textarea
            className="field-control field-message"
            id="field-message"
            name="message"
            rows={6}
            required
            aria-invalid={messageError || undefined}
            aria-describedby={messageError ? "hint-message error-message" : "hint-message"}
            onChange={(event) => clearErrorWhenValid("message", event.target.value)}
          />
        </div>

        <button className="button form-submit" type="submit">
          {form.submit}
        </button>
      </form>

      {result ? (
        <div className="form-result" key={result.attempt}>
          <h3 className="form-result-title" tabIndex={-1} ref={resultHeading}>
            {form.result.title}
          </h3>
          <p>{form.result.text}</p>
          {result.tooLong ? <p>{form.result.tooLong}</p> : null}
          <p>{form.result.fallback}</p>
          <p className="form-result-address">{email}</p>
          <CopyButton value={email} label={buttons.copyAddress} doneLabel={buttons.addressCopied} />
          <label className="field-label" htmlFor="result-message">
            {form.result.messageLabel}
          </label>
          <textarea className="field-control field-message" id="result-message" rows={8} readOnly value={result.text} />
          <CopyButton value={result.text} label={buttons.copyMessage} doneLabel={buttons.messageCopied} />
        </div>
      ) : null}
    </>
  );
}
