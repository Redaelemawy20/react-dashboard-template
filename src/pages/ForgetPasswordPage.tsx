import { useState } from "react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { ForgetPasswordForm } from "@/components/auth/ForgetPasswordForm";
import { OTPVerificationForm } from "@/components/auth/OTPVerificationForm";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

export function ForgetPasswordPage() {
  const [step, setStep] = useState<"phone" | "otp" | "reset">("phone");

  const getTitle = () => {
    switch (step) {
      case "otp":
        return "ENTER THE CODE SENT TO YOUR PHONE";
      case "reset":
        return "CREATE A NEW PASSWORD";
      default:
        return "FORGET PASSWORD";
    }
  };

  const renderForm = () => {
    switch (step) {
      case "otp":
        return <OTPVerificationForm onVerified={() => setStep("reset")} />;
      case "reset":
        return <ResetPasswordForm />;
      default:
        return <ForgetPasswordForm onCodeSent={() => setStep("otp")} />;
    }
  };

  return (
    <AuthLayout title={getTitle()} maxWidth="max-w-[436px]">
      {renderForm()}
    </AuthLayout>
  );
}
