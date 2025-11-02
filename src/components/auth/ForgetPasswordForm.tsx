import { useState } from "react";
import { PhoneInput } from "@/components/ui/phone-input";
import { SubmitBtn } from "../common/SubmitBtn";

interface ForgetPasswordFormProps {
  onCodeSent: () => void;
}

export function ForgetPasswordForm({ onCodeSent }: ForgetPasswordFormProps) {
  const [phoneNumber, setPhoneNumber] = useState<string>("");

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle send verification code logic here
    console.log("Sending verification code to:", phoneNumber);
    onCodeSent();
  };

  return (
    <form onSubmit={handleSendCode} className="space-y-6">
      {/* Phone Number Field */}
      <div>
        <PhoneInput
          defaultCountry="EG"
          value={phoneNumber}
          onChange={setPhoneNumber}
          placeholder="Phone Number"
          className="h-14 text-muted-foreground"
        />
      </div>

      {/* Send Verification Button */}
      <SubmitBtn disabled={!phoneNumber}>Send Verification Code</SubmitBtn>

      {/* Login Link */}
      <div className="font-secondary text-center  font-medium leading-5">
        Already have an account?{" "}
        <a
          href="/login"
          className=" hover:text-primary/80 underline transition-colors underline-offset-[22%]"
        >
          Log in
        </a>
      </div>
    </form>
  );
}
