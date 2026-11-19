import { useState } from "react";

const initialData = {
  name: "",
  email: "",
  city: "",
  phone: "",
  plan: "",
  agree: false,
};

const STEP_TITLES = ["Your details", "Contact", "Plan & confirm"];

function validate(step, data) {
  const errors = {};
  if (step === 0) {
    if (!data.name.trim()) errors.name = "Name is required";
    if (!data.email.includes("@")) errors.email = "Enter a valid email";
  }
  if (step === 1) {
    if (!data.city.trim()) errors.city = "City is required";
    if (!/^\d{11}$/.test(data.phone)) errors.phone = "Phone must be 11 digits";
  }
  if (step === 2) {
    if (!data.plan) errors.plan = "Choose a plan";
    if (!data.agree) errors.agree = "You must accept the terms";
  }
  return errors;
}

function Field({ label, name, error, children }) {
  return (
    <div className="mb-3">
      <label className="form-label fw-semibold" htmlFor={`ms-${name}`}>{label}</label>
      {children}
      {error && <p className="error">{error}</p>}
    </div>
  );
}

// Child steps only render fields; all state lives in the parent
function StepOne({ data, errors, onChange }) {
  return (
    <>
      <Field label="Name" name="name" error={errors.name}>
        <input id="ms-name" className="form-control" name="name" value={data.name} onChange={onChange} />
      </Field>
      <Field label="Email" name="email" error={errors.email}>
        <input id="ms-email" className="form-control" name="email" type="email" value={data.email} onChange={onChange} />
      </Field>
    </>
  );
}

function StepTwo({ data, errors, onChange }) {
  return (
    <>
      <Field label="City" name="city" error={errors.city}>
        <input id="ms-city" className="form-control" name="city" value={data.city} onChange={onChange} />
      </Field>
      <Field label="Phone" name="phone" error={errors.phone}>
        <input id="ms-phone" className="form-control" name="phone" inputMode="numeric" value={data.phone} onChange={onChange} />
      </Field>
    </>
  );
}

function StepThree({ data, errors, onChange }) {
  return (
    <>
      <Field label="Plan" name="plan" error={errors.plan}>
        <select id="ms-plan" className="form-select" name="plan" value={data.plan} onChange={onChange}>
          <option value="">Select…</option>
          <option value="free">Free</option>
          <option value="student">Student</option>
          <option value="pro">Pro</option>
        </select>
      </Field>
      <div className="form-check mb-3">
        <input id="ms-agree" type="checkbox" className="form-check-input" name="agree" checked={data.agree} onChange={onChange} />
        <label className="form-check-label" htmlFor="ms-agree">I accept the terms</label>
        {errors.agree && <p className="error">{errors.agree}</p>}
      </div>
    </>
  );
}

function MultiStepForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  function handleNext() {
    const next = validate(step, data);
    setErrors(next);
    if (Object.keys(next).length === 0) setStep((s) => s + 1);
  }

  function handleBack() {
    setErrors({});
    setStep((s) => s - 1);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = validate(step, data);
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    console.log("Submitting", data);
    setSubmitted(true);
  }

  function handleRestart() {
    setData(initialData);
    setStep(0);
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div>
        <p className="alert alert-success">Registration complete!</p>
        <dl className="row mb-3">
          <dt className="col-3">Name</dt><dd className="col-9">{data.name}</dd>
          <dt className="col-3">Email</dt><dd className="col-9">{data.email}</dd>
          <dt className="col-3">City</dt><dd className="col-9">{data.city}</dd>
          <dt className="col-3">Phone</dt><dd className="col-9">{data.phone}</dd>
          <dt className="col-3">Plan</dt><dd className="col-9 text-capitalize">{data.plan}</dd>
        </dl>
        <button type="button" className="btn btn-outline-secondary" onClick={handleRestart}>
          Start again
        </button>
      </div>
    );
  }

  const Step = [StepOne, StepTwo, StepThree][step];

  return (
    <form onSubmit={handleSubmit} noValidate>
      <ol className="steps">
        {STEP_TITLES.map((t, i) => (
          <li key={t} className={i === step ? "is-current" : i < step ? "is-done" : ""}>
            {i + 1}. {t}
          </li>
        ))}
      </ol>

      <Step data={data} errors={errors} onChange={handleChange} />

      <div className="d-flex gap-2">
        {step > 0 && (
          <button type="button" className="btn btn-outline-secondary" onClick={handleBack}>
            Back
          </button>
        )}
        {/* Different keys stop React reusing the same <button> node: otherwise the
            click on "Next" turns that node into type="submit" and submits the form */}
        {step < 2 ? (
          <button key="next" type="button" className="btn btn-primary" onClick={handleNext}>
            Next
          </button>
        ) : (
          <button key="submit" type="submit" className="btn btn-primary">
            Submit
          </button>
        )}
      </div>
    </form>
  );
}

export default MultiStepForm;
