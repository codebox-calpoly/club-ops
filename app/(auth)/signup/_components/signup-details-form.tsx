import { useCallback, useState, type SubmitEvent } from "react";
import styles from "./signup.module.css";

const usernameMaxLength = 32;
const usernameHint = `Use up to ${usernameMaxLength} letters, numbers, underscores, or hyphens.`;

export type SignupDetails = {
  username: string;
  email: string;
};

type SignupDetailsFormProps = {
  details: SignupDetails;
  onContinue: (details: SignupDetails) => void;
};

export function SignupDetailsForm({
  details,
  onContinue,
}: SignupDetailsFormProps) {
  const [isValid, setIsValid] = useState(false);
  const [isUsernameInvalid, setIsUsernameInvalid] = useState(false);

  const syncValidity = useCallback((form: HTMLFormElement | null) => {
    if (!form) return;
    const username = form.querySelector<HTMLInputElement>("#username");
    setIsValid(form.matches(":valid"));
    setIsUsernameInvalid(username?.validity.patternMismatch ?? false);
  }, []);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    onContinue({
      username: String(formData.get("username") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
    });
  }

  return (
    <form
      ref={syncValidity}
      className={`${styles.stepBody} ${details.email ? styles.detailsReveal : ""}`}
      method="post"
      onChange={(event) => syncValidity(event.currentTarget)}
      onFocus={(event) => syncValidity(event.currentTarget)}
      onSubmit={handleSubmit}
    >
      <div>
        <label className={styles.fieldLabel} htmlFor="username">
          Username
        </label>
        <input
          className={styles.textInput}
          id="username"
          name="username"
          autoComplete="username"
          autoCapitalize="none"
          defaultValue={details.username}
          pattern={String.raw`[A-Za-z0-9_\-]{1,${usernameMaxLength}}`}
          title={usernameHint}
          aria-invalid={isUsernameInvalid || undefined}
          aria-describedby={isUsernameInvalid ? "username-error" : undefined}
          required
        />
        {isUsernameInvalid && (
          <p className="mt-2 text-sm text-(--signup-error)" id="username-error" role="alert">
            {usernameHint}
          </p>
        )}
      </div>

      <div>
        <label className={styles.fieldLabel} htmlFor="email">
          Email address
        </label>
        <input
          className={styles.textInput}
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={details.email}
          pattern="[^@]+@[^@]+\.(?:[A-Za-z]{2,}|[Xx][Nn]--[A-Za-z0-9\-]+)"
          title="Enter a full email address, such as name@example.edu."
          required
        />
      </div>

      <button className={styles.primaryButton} type="submit" disabled={!isValid}>
        Sign up
      </button>
    </form>
  );
}
