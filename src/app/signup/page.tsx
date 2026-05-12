import { SignUpForm } from "@/components/SignUpForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create your account | Jasper",
  description: "Sign up for Jasper and put AI agents to work for your marketing team.",
};

export default function SignUpPage() {
  return <SignUpForm />;
}
