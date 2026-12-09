import { National_Park } from "next/font/google";
import { SignupFlow } from "./signup-flow";
import styles from "./signup.module.css";

const nationalPark = National_Park({
  subsets: ["latin"],
  fallback: ["system-ui", "sans-serif"],
  adjustFontFallback: false,
});

export function Signup() {
  return (
    <main
      className={`${nationalPark.className} ${styles.palette} grid flex-1 items-start justify-items-center bg-(--signup-canvas) px-5 pt-[clamp(2.5rem,17svh,10rem)] pb-10 text-(--signup-text) selection:bg-(--signup-selection) selection:text-(--signup-selection-text)`}
    >
      <div className="w-full max-w-md">
        <p className="mb-4 text-lg font-bold text-(--signup-muted)">
          Club Operations
        </p>
        <div className="rounded-2xl border border-(--signup-divider) bg-(--signup-panel) p-6 sm:p-10">
          <SignupFlow />
        </div>
      </div>
    </main>
  );
}
