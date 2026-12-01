import { useState } from 'react';

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  department: '',
  designation: '',
  joiningDate: '',
  status: 'Active',
};

const DEPARTMENTS = ['Engineering', 'HR', 'Finance', 'Marketing', 'Sales', 'Operations', 'Design', 'Support'];

function validate(v) {
  const e = {};
  if (!v.name.trim() || v.name.trim().length < 2) e.name = 'Name must be at least 2 characters';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email';
  if (!/^(\+91)?[6-9]\d{9}$/.test(v.phone.replace(/[\s-]/g, '')))
    e.phone = 'Enter a valid 10-digit mobile number (starts with 6-9)';
  if (!v.department) e.department = 'Select a department';
  if (!v.designation.trim()) e.designation = 'Designation is required';
  if (!v.joiningDate) e.joiningDate = 'Joining date is required';
  return e;
}

// Defined OUTSIDE the form component so inputs keep focus while typing
function Field({ label, name, error, children }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {children}
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

export default function EmployeeForm({ initial, onSubmit, onClose }) {
  const [values, setValues] = useState(
    initial ? { ...EMPTY, ...initial, joiningDate: initial.joiningDate?.slice(0, 10) } : EMPTY
  );
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState('');

  const change = (e) => {
    let { name, value } = e.target;
    if (name === 'phone') value = value.replace(/[^\d+]/g, '').slice(0, 13); // digits and + only
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: undefined });
  };

  const submit = async (e) => {
    e.preventDefault();
    const v = validate(values);
    setErrors(v);
    if (Object.keys(v).length) return;

    setSaving(true);
    setServerError('');
    try {
      await onSubmit(values);
    } catch (err) {
      const fieldErrors = {};
      (err.errors || []).forEach((x) => (fieldErrors[x.field] = x.message));
      setErrors(fieldErrors);
      setServerError(err.message);
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{initial ? 'Edit Employee' : 'Add Employee'}</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close">×</button>
        </div>

        <form onSubmit={submit} noValidate>
          {serverError && <div className="alert alert-error">{serverError}</div>}
          <div className="form-grid">
            <Field label="Full Name" name="name" error={errors.name}>
              <input id="name" name="name" value={values.name} onChange={change} placeholder="John Doe" />
            </Field>
            <Field label="Email" name="email" error={errors.email}>
              <input id="email" name="email" type="email" value={values.email} onChange={change} placeholder="john@company.com" />
            </Field>
            <Field label="Phone Number" name="phone" error={errors.phone}>
              <input id="phone" name="phone" type="tel" inputMode="numeric" maxLength={13}
                value={values.phone} onChange={change} placeholder="9876543210" />
            </Field>
            <Field label="Department" name="department" error={errors.department}>
              <select id="department" name="department" value={values.department} onChange={change}>
                <option value="">Select department</option>
                {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
              </select>
            </Field>
            <Field label="Designation" name="designation" error={errors.designation}>
              <input id="designation" name="designation" value={values.designation} onChange={change} placeholder="Software Engineer" />
            </Field>
            <Field label="Joining Date" name="joiningDate" error={errors.joiningDate}>
              <input id="joiningDate" name="joiningDate" type="date" value={values.joiningDate} onChange={change} />
            </Field>
            <Field label="Status" name="status" error={errors.status}>
              <select id="status" name="status" value={values.status} onChange={change}>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </Field>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : initial ? 'Update' : 'Add Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
