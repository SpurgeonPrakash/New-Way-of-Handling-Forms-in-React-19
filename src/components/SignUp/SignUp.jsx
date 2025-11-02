import React, { useState } from "react";
import "./SignUp.css";
import { SignUpAPI } from "../../api/SignUp";

const SignUp = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [isPending, setIsPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsPending(true);
    try {
      const res = await SignUpAPI(form);
      setMessage(res.message);
      setSuccess(res.success);
      setForm({
        email: "",
        password: "",
      });
    } catch (error) {
      setMessage(error.message);
      setSuccess(error.success);
    } finally {
      setIsPending(false);
    }
  };

  if (isPending) {
    return <>Loading...</>;
  }
  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Signup</h1>
        <form onSubmit={handleSubmit}>
          {message && (
            <div className={`message ${success ? "successMsg" : "errorMsg"}`}>
              {message}
            </div>
          )}
          <div className="formGroup">
            <label htmlFor="email">Email</label>
            <input
              type="text"
              id="email"
              name="email"
              value={form.email}
              onChange={(e) => handleChange(e)}
            />
          </div>
          <div className="formGroup">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={form.password}
              onChange={(e) => handleChange(e)}
            />
          </div>
          <button className="submit">
            {isPending ? "Submitting.." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
