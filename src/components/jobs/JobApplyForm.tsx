"use client";

import { useMemo, useState } from "react";

type Props = {
  jobTitle: string;
  contactPhone?: string;
};

export function JobApplyForm({ jobTitle, contactPhone }: Props) {
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  const [form, setForm] = useState({
    lastName: "",
    firstName: "",
    email: "",
    phone: "",
    birthDate: "",
    gender: "",
    position: jobTitle,
    photo: null as File | null,
    cv: null as File | null,
  });

  const requiredMissing = useMemo(() => {
    return (
      !form.lastName.trim() ||
      !form.firstName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.position.trim()
    );
  }, [form]);

  return (
    <section className="mt-12 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8">
      <h2 className="text-2xl font-bold text-slate-900">Ажил горилогчийн бөглөх хэсэг</h2>

      {status === "submitted" ? (
        <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
          Өргөдөл амжилттай бүртгэгдлээ. {contactPhone ? `Холбоо барих: ${contactPhone}` : null}
        </div>
      ) : null}

      <form
        className="mt-8 grid gap-6 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (requiredMissing) return;
          setStatus("submitted");
        }}
      >
        <Field
          label="Овог"
          required
          placeholder="Энд бичнэ үү."
          value={form.lastName}
          onChange={(v) => setForm((s) => ({ ...s, lastName: v }))}
        />
        <Field
          label="Нэр"
          required
          placeholder="Энд бичнэ үү."
          value={form.firstName}
          onChange={(v) => setForm((s) => ({ ...s, firstName: v }))}
        />
        <Field
          label="И-мэйл"
          required
          type="email"
          placeholder="Энд бичнэ үү."
          value={form.email}
          onChange={(v) => setForm((s) => ({ ...s, email: v }))}
        />
        <Field
          label="Холбоо барих дугаар"
          required
          placeholder="Энд бичнэ үү."
          value={form.phone}
          onChange={(v) => setForm((s) => ({ ...s, phone: v }))}
        />

        <Field
          label="Төрсөн огноо"
          type="date"
          placeholder="Энд дарна уу."
          value={form.birthDate}
          onChange={(v) => setForm((s) => ({ ...s, birthDate: v }))}
        />

        <div>
          <Label label="Хүйс" />
          <div className="mt-3 flex flex-col gap-2">
            <Radio
              label="Эр"
              checked={form.gender === "Эр"}
              onChange={() => setForm((s) => ({ ...s, gender: "Эр" }))}
            />
            <Radio
              label="Эм"
              checked={form.gender === "Эм"}
              onChange={() => setForm((s) => ({ ...s, gender: "Эм" }))}
            />
          </div>
        </div>

        <Field
          label="Сонирхож буй албан тушаал"
          required
          placeholder="Энд бичнэ үү."
          value={form.position}
          onChange={(v) => setForm((s) => ({ ...s, position: v }))}
        />

        <FileField
          label="Зураг"
          onPick={(file) => setForm((s) => ({ ...s, photo: file }))}
          pickedName={form.photo?.name}
        />

        <FileField
          label="CV хавсаргах"
          onPick={(file) => setForm((s) => ({ ...s, cv: file }))}
          pickedName={form.cv?.name}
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

function Radio({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-slate-700">
      <input
        type="radio"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 accent-brand-blue"
      />
      {label}
    </label>
  );
}

function FileField({
  label,
  pickedName,
  onPick,
}: {
  label: string;
  pickedName?: string;
  onPick: (file: File | null) => void;
}) {
  return (
    <div>
      <Label label={label} />
      <div className="mt-3 flex items-center gap-4">
        <label className="inline-flex cursor-pointer rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50">
          Файл оруулах
          <input
            type="file"
            className="hidden"
            onChange={(e) => onPick(e.target.files?.item(0) ?? null)}
          />
        </label>
        <span className="text-sm text-slate-500">
          {pickedName ? pickedName : "Сонгосон файл байхгүй байна."}
        </span>
      </div>
    </div>
  );
}

