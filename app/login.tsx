"use client";
import { useState } from "react";
import Link from "next/link";

export default function Login() {
  const [showCodeInput, setShowCodeInput] = useState(false);

  return (
    <div className="mx-auto mt-16 max-w-md rounded-lg border p-6">
      <h1 className="text-2xl font-bold">Log in</h1>
      {!showCodeInput ? (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setShowCodeInput(true);
          }}
        >
          <p className="mb-4">
            Enter your email to receive an one-time password.
          </p>

          <label htmlFor="email"> Email Address</label>
          <input
            className="mt-1 block w-full rounded border p-2"
            id="email"
            name="email"
            type="email"
            placeholder="yourname@example.com"
            required
          />
          <button
            className="mt-4 rounded bg-green-600 px-4 py-2 text-white"
            type="submit"
          >
            Send code
          </button>
        </form>
      ) : (
        <div className="mx-auto mt-16 max-w-md rounded-lg border p-6">
          <p>Enter your one-time password.</p>
          <label htmlFor="code">One-time password</label>
          <input
            className="mt-1 block w-full rounded border p-2"
            id="code"
            name="code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="Enter your code"
          />

          <button
            className="mt-4 rounded bg-green-600 px-4 py-2 text-white"
            type="button"
            onClick={() => setShowCodeInput(false)}
          >
            Back
          </button>
        </div>
      )}
      <p>
        Don&apos;t have an account? <Link href="/signup">Sign up</Link>
      </p>
    </div>
  );
}
