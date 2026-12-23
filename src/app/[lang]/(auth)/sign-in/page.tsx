import { Suspense } from "react";
import { AuthForm } from "../auth-form";
import { AuthHeading, authMetadata } from "../auth-heading";

export const generateMetadata = () => authMetadata("signIn");

export default function SignInPage() {
  return (
    <>
      <AuthHeading page="signIn" />
      <Suspense>
        <AuthForm mode="sign-in" />
      </Suspense>
    </>
  );
}
