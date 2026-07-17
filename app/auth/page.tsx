import type { Metadata } from "next";
import AuthForms from "@/components/AuthForms";

export const metadata: Metadata = {
  title: "Sign in | TripPlanner",
  description: "Sign in or create an account to start planning your next trip.",
};

export default function AuthPage() {
  return <AuthForms />;
}