import { useCallback, useState, type SubmitEvent } from "react";
import styles from "./signup.module.css";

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

  const syncValidity = useCallback((form: HTMLFormElement | null) => {
    if (form) setIsValid(form.matches(":valid"));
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
      className={`mt-3 space-y-5 ${details.email ? styles.detailsReveal : ""}`}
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
          pattern="[A-Za-z0-9_\-]+"
          title="Use only letters, numbers, underscores, and hyphens."
          required
        />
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
