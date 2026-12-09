"use client";

import Link from "next/link";
import { useState } from "react";
import { SignupDetailsForm, type SignupDetails } from "./signup-details-form";
import styles from "./signup.module.css";
import { VerificationCodeForm } from "./verification-code-form";

const headings = {
  details: "Create your account",
  code: "Enter your code",
  complete: "Sign-up preview complete",
};

type SignupState = { step: keyof typeof headings; details: SignupDetails };

const emptyFlow: SignupState = {
  step: "details",
  details: { username: "", email: "" },
};

function focusHeading(heading: HTMLHeadingElement | null) {
  heading?.focus();
}

export function SignupFlow() {
  const [flow, setFlow] = useState<SignupState>();
  const { step, details } = flow ?? emptyFlow;

  function resetPreview() {
    setFlow(emptyFlow);
  }

  return (
    <>
      <h1
        key={step}
        ref={flow && step !== "code" ? focusHeading : undefined}
        tabIndex={-1}
        className="text-3xl leading-tight font-bold tracking-tight text-balance focus:outline-none sm:text-4xl"
      >
        {headings[step]}
      </h1>

      {step === "details" && (
        <SignupDetailsForm
          details={details}
          onContinue={(details) => setFlow({ step: "code", details })}
        />
      )}

      {step === "code" && (
        <div className={styles.codeReveal}>
          <p className={styles.description} id="code-instructions">
            Use the six digit verification code sent to{" "}
            <strong className="font-semibold">{details.email}</strong>
            .
          </p>

          <VerificationCodeForm
            onVerify={() => setFlow({ step: "complete", details })}
          />

          <button
            className={`${styles.textAction} mt-3 min-h-11 cursor-pointer text-base`}
            type="button"
            onClick={() => setFlow({ step: "details", details })}
          >
            Go back
          </button>
        </div>
      )}

      {step === "complete" && (
        <>
          <p className={styles.description}>
            The demo code for {details.email} was accepted.
          </p>
          <button
            className={`${styles.primaryButton} mt-6`}
            type="button"
            onClick={resetPreview}
          >
            Start over
          </button>
        </>
      )}

      <p className="mt-6 border-t border-(--signup-divider) pt-2.5 text-base text-(--signup-muted)">
        Already have an account?{" "}
        <Link
          className={`${styles.textAction} inline-flex min-h-11 items-center`}
          href="/login"
          prefetch={false}
          onNavigate={step === "complete" ? resetPreview : undefined}
        >
          Log in
        </Link>
      </p>
    </>
  );
}
