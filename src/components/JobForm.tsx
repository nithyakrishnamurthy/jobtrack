import { useEffect, useRef, useState, type FormEvent } from 'react';
import { STATUSES, type Job, type JobInput, type Status } from '../types';

const today = () => new Date().toISOString().slice(0, 10);
type Errors = Partial<Record<'company' | 'role' | 'link' | 'date', string>>;

function validate(v: JobInput): Errors {
  const e: Errors = {};
  if (!v.company.trim()) e.company = 'Enter the company name.';
  if (!v.role.trim()) e.role = 'Enter the role you are applying for.';
  if (v.link.trim()) {
    try {
      const u = new URL(v.link.trim());
      if (!/^https?:$/.test(u.protocol)) throw new Error();
    } catch {
      e.link = 'Use a full link that starts with http:// or https://.';
    }
  }
  if (!v.date) e.date = 'Pick the application date.';
  return e;
}

interface Props { job?: Job; onSave: (v: JobInput) => void; onCancel: () => void }

export default function JobForm({ job, onSave, onCancel }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [v, setV] = useState<JobInput>({
    company: job?.company ?? '', role: job?.role ?? '', link: job?.link ?? '',
    date: job?.date ?? today(), status: job?.status ?? 'Saved',
  });
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => { ref.current?.showModal(); }, []);

  const set = (k: keyof JobInput, val: string) => setV((p) => ({ ...p, [k]: val }));

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(v);
    setErrors(e);
    if (Object.keys(e).length) {
      setTimeout(() => ref.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    onSave({ ...v, company: v.company.trim(), role: v.role.trim(), link: v.link.trim() });
  };

  const field = (k: 'company' | 'role' | 'link' | 'date', label: string, type = 'text', hint?: string) => (
    <div className="field">
      <label htmlFor={`f-${k}`}>{label}</label>
      <input id={`f-${k}`} type={type} value={v[k]} onChange={(e) => set(k, e.target.value)}
        placeholder={hint} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined}
        autoFocus={k === 'company'} />
      {errors[k] && <p className="error" id={`e-${k}`} role="alert">{errors[k]}</p>}
    </div>
  );

  return (
    <dialog ref={ref} className="modal" onClose={onCancel} aria-labelledby="form-title">
      <form onSubmit={submit} noValidate>
        <h2 id="form-title">{job ? 'Edit application' : 'Add an application'}</h2>
        {field('company', 'Company', 'text', 'Northwind Studio')}
        {field('role', 'Role', 'text', 'Product designer')}
        {field('link', 'Job link (optional)', 'url', 'https://…')}
        <div className="row">
          {field('date', 'Application date', 'date')}
          <div className="field">
            <label htmlFor="f-status">Status</label>
            <select id="f-status" value={v.status} onChange={(e) => set('status', e.target.value as Status)}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <div className="actions">
          <button type="button" className="btn ghost" onClick={() => ref.current?.close()}>Cancel</button>
          <button type="submit" className="btn">{job ? 'Save changes' : 'Add application'}</button>
        </div>
      </form>
    </dialog>
  );
}
