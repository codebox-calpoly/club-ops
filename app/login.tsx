"use client";
import { useState } from "react";
import Link from "next/link";

export default function Login() {
  const [showCodeInput, setShowCodeInput] = useState(false);

  return (
    <div>
      <h1>Log in</h1>
      {!showCodeInput ? (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setShowCodeInput(true);
          }}
        >
          <p>Enter your email to receive an one-time password.</p>

          <label htmlFor="email"> Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="yourname@example.com"
            required
          />
          <button type="submit">Send code</button>
        </form>
      ) : (
        <div>
          <p>Enter your one-time password.</p>
          <label htmlFor="code">One-time password</label>
          <input
            id="code"
            name="code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="Enter your code"
          />

          <button type="button" onClick={() => setShowCodeInput(false)}>
            Back
          </button>
        </div>
      )}
    </div>
  );
}
