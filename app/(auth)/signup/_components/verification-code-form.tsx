import {
  useRef,
  useState,
  type ClipboardEvent,
  type MouseEvent,
  type SubmitEvent,
} from "react";
import styles from "./signup.module.css";

const codeLength = 6;
const emptyEntry = { code: "", start: 0, end: 0 };
const digitIndexes = Array.from({ length: codeLength }, (_, index) => index);
const formattedCode = new RegExp(
  String.raw`^[0-9](?:[\s-]*[0-9]){${codeLength - 1}}$`,
);

function focusCode(input: HTMLInputElement | null) {
  input?.focus();
}

function slotAt(input: HTMLInputElement, pointerX: number) {
  const { left, width } = input.getBoundingClientRect();
  const index = Math.floor(((pointerX - left) / width) * codeLength);
  return Math.min(codeLength - 1, Math.max(0, index));
}

function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

export function VerificationCodeForm({ onVerify }: { onVerify: () => void }) {
  const [entry, setEntry] = useState(emptyEntry);
  const [hasPasteError, setHasPasteError] = useState(false);
  const [resendCount, setResendCount] = useState(0);
  const pointerStart = useRef<number | null>(null);
  const { code, start, end } = entry;
  const isComplete = code.length === codeLength;

  function syncInput(input: HTMLInputElement) {
    const start = input.selectionStart ?? input.value.length;
    setEntry({ code: input.value, start, end: input.selectionEnd ?? start });
  }

  function updateCode(input: HTMLInputElement) {
    const digits = digitsOnly(input.value).slice(0, codeLength);

    if (input.value !== digits) {
      const prefix = input.value.slice(0, input.selectionStart ?? undefined);
      const caret = digitsOnly(prefix).length;
      input.value = digits;
      input.setSelectionRange(caret, caret);
    }

    syncInput(input);
    setHasPasteError(false);
  }

  function pasteCode(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const text = event.clipboardData.getData("text/plain").trim();
    if (!formattedCode.test(text)) {
      setHasPasteError(true);
      return;
    }

    const input = event.currentTarget;
    input.value = digitsOnly(text);
    input.setSelectionRange(codeLength, codeLength);
    syncInput(input);
    setHasPasteError(false);
  }

  function selectDigits(event: MouseEvent<HTMLInputElement>) {
    if (event.detail === 0) return;

    const input = event.currentTarget;
    const slot = slotAt(input, event.clientX);
    const anchor = pointerStart.current ?? slot;
    input.setSelectionRange(Math.min(anchor, slot), Math.max(anchor, slot) + 1);
    syncInput(input);
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    onVerify();
  }

  function resendCode() {
    pointerStart.current = null;
    setEntry(emptyEntry);
    setHasPasteError(false);
    setResendCount((count) => count + 1);
  }

  return (
    <form className={styles.codeForm} method="post" onSubmit={handleSubmit}>
      <div>
        <label className={styles.fieldLabel} htmlFor="code">
          Verification code
        </label>
        <div className={styles.codeField}>
          <input
            key={resendCount}
            ref={focusCode}
            className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
            id="code"
            name="code"
            type="text"
            dir="ltr"
            inputMode="numeric"
            autoComplete="off"
            aria-describedby={
              hasPasteError ? "code-instructions code-error" : "code-instructions"
            }
            aria-invalid={(hasPasteError && !isComplete) || undefined}
            pattern={`[0-9]{${codeLength}}`}
            required
            onChange={(event) => updateCode(event.currentTarget)}
            onSelect={(event) => syncInput(event.currentTarget)}
            onPointerDown={(event) => {
              pointerStart.current = slotAt(event.currentTarget, event.clientX);
            }}
            onClick={selectDigits}
            onPaste={pasteCode}
          />
          <div
            className="grid grid-cols-6 gap-2"
            dir="ltr"
            aria-hidden="true"
          >
            {digitIndexes.map((index) => {
              const digit = code[index];
              const isActive = !isComplete && index === start;
              const isSelected = index >= start && index < end;

              return (
                <span
                  key={index}
                  data-active={isActive || undefined}
                  data-filled={Boolean(digit) || undefined}
                  data-selected={isSelected || undefined}
                  className={styles.codeSlot}
                >
                  {digit && (
                    <span key={digit} className={styles.digitReveal}>
                      {digit}
                    </span>
                  )}
                </span>
              );
            })}
          </div>
        </div>
        {hasPasteError && (
          <p
            className="mt-2 text-base text-(--signup-error)"
            id="code-error"
            role="alert"
          >
            Paste exactly six digits.
          </p>
        )}
      </div>
      <button className={styles.primaryButton} type="submit" disabled={!isComplete}>
        Verify code
      </button>
      <div>
        <button
          className={`${styles.textAction} min-h-8 cursor-pointer text-sm`}
          type="button"
          onClick={resendCode}
        >
          Resend code
        </button>
        <p className="text-sm text-(--signup-muted)" role="status">
          {resendCount > 0 && (
            <span key={resendCount}>Resend simulated. Enter any six digits.</span>
          )}
        </p>
      </div>
    </form>
  );
}
