import { useState } from "react";

const emptyForm = { name: "", email: "", password: "" };

function SignupForm() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  // One handler for every field: the input's name picks the key to update
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.email.includes("@")) next.email = "Enter a valid email";
    if (form.password.length < 8) next.password = "At least 8 characters";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setMessage("");
      return;
    }
    console.log("Submitting", form);
    setMessage(`Signed up as ${form.name} (${form.email})`);
    setForm(emptyForm);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label className="form-label fw-semibold" htmlFor="signup-name">Name</label>
        <input id="signup-name" className="form-control" name="name" value={form.name} onChange={handleChange} />
        {errors.name && <p className="error">{errors.name}</p>}
      </div>

      <div className="mb-3">
        <label className="form-label fw-semibold" htmlFor="signup-email">Email</label>
        <input id="signup-email" className="form-control" name="email" type="email" value={form.email} onChange={handleChange} />
        {errors.email && <p className="error">{errors.email}</p>}
      </div>

      <div className="mb-3">
        <label className="form-label fw-semibold" htmlFor="signup-password">Password</label>
        <input id="signup-password" className="form-control" name="password" type="password" value={form.password} onChange={handleChange} />
        {errors.password && <p className="error">{errors.password}</p>}
      </div>

      <button type="submit" className="btn btn-primary w-100">
        Sign up
      </button>
      {message && <p className="alert alert-success mt-3 mb-0">{message}</p>}
    </form>
  );
}

export default SignupForm;
