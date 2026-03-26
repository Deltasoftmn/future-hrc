"use client";

import { useMemo, useState } from "react";

export function EmployerOrderForm() {
  const [status, setStatus] = useState<"idle" | "submitted">("idle");
  const [form, setForm] = useState({
    company: "",
    position: "",
    salary: "",
    experience: "",
    phone: "",
    email: "",
  });

  const requiredMissing = useMemo(() => {
    return (
      !form.company.trim() ||
      !form.position.trim() ||
      !form.salary.trim() ||
      !form.phone.trim()
    );
  }, [form]);

  return (
    <section className="rounded-2xl bg-white">
      <h1 className="text-center text-2xl font-bold text-slate-900">
        Ажилтны захиалга
      </h1>

      {status === "submitted" ? (
        <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
          Захиалга амжилттай илгээгдлээ.
        </div>
      ) : null}

      <form
        className="mt-10 grid gap-6 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (requiredMissing) return;
          setStatus("submitted");
        }}
      >
        <Field
          label="Компанийн нэр"
          required
          placeholder="Энд бичнэ үү."
          value={form.company}
          onChange={(v) => setForm((s) => ({ ...s, company: v }))}
        />
        <Field
          label="Захиалах албан тушаалын нэр"
          required
          placeholder="Энд бичнэ үү."
          value={form.position}
          onChange={(v) => setForm((s) => ({ ...s, position: v }))}
        />
        <Field
          label="Цалин хөлсний санал"
          required
          placeholder="Энд бичнэ үү."
          value={form.salary}
          onChange={(v) => setForm((s) => ({ ...s, salary: v }))}
        />
        <Field
          label="Туршлага"
          placeholder="Энд бичнэ үү."
          value={form.experience}
          onChange={(v) => setForm((s) => ({ ...s, experience: v }))}
        />
        <Field
          label="Холбоо барих утас"
          required
          placeholder="Энд бичнэ үү."
          value={form.phone}
          onChange={(v) => setForm((s) => ({ ...s, phone: v }))}
        />
        <Field
          label="И-мэйл хаяг"
          type="email"
          placeholder="Энд бичнэ үү."
          value={form.email}
          onChange={(v) => setForm((s) => ({ ...s, email: v }))}
        />

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={requiredMissing}
            className="inline-flex rounded-lg bg-brand-blue px-10 py-3 text-sm font-semibold text-white shadow-md shadow-brand-blue/20 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Илгээх
          </button>
          {requiredMissing ? (
            <p className="mt-3 text-xs text-slate-500">
              * тэмдэгтэй талбаруудыг бөглөнө үү.
            </p>
          ) : null}
        </div>
      </form>
    </section>
  );
}

function Label({ label, required }: { label: string; required?: boolean }) {
  return (
    <div className="text-sm font-semibold text-slate-900">
      {label} {required ? <span className="text-red-500">*</span> : null}
    </div>
  );
}

function Field({
  label,
  required,
  type = "text",
  placeholder,
  value,
  onChange,
}: {
  label: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <Label label={label} required={required} />
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-3 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-blue/50 focus:outline-none focus:ring-4 focus:ring-brand-blue/10"
      />
    </label>
  );
}

