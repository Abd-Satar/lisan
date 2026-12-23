import { Suspense } from "react";
import { AuthForm } from "../auth-form";
import { AuthHeading, authMetadata } from "../auth-heading";

export const generateMetadata = () => authMetadata("signUp");

export default function SignUpPage() {
  return (
    <>
      <AuthHeading page="signUp" />
      <Suspense>
        <AuthForm mode="sign-up" />
      </Suspense>
    </>
  );
}
