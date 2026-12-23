import { AuthHeading, authMetadata } from "../auth-heading";
import { ForgotPasswordForm } from "./forgot-password-form";

export const generateMetadata = () => authMetadata("forgot");

export default function ForgotPasswordPage() {
  return (
    <>
      <AuthHeading page="forgot" />
      <ForgotPasswordForm />
    </>
  );
}
