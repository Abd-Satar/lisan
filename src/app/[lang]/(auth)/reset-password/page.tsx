import { Suspense } from "react";
import { AuthHeading, authMetadata } from "../auth-heading";
import { ResetPasswordForm } from "./reset-password-form";

export const generateMetadata = () => authMetadata("reset");

export default function ResetPasswordPage() {
  return (
    <>
      <AuthHeading page="reset" />
      {/* The token is read from the URL, which is only known at request time. */}
      <Suspense>
        <ResetPasswordForm />
      </Suspense>
    </>
  );
}
