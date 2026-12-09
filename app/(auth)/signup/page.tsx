import type { Metadata } from "next";
import { Signup } from "./_components/signup";

export const metadata: Metadata = {
  title: "Sign up | Club Operations",
  description: "Create a Club Operations account.",
};

export default function SignupPage() {
  return <Signup />;
}
