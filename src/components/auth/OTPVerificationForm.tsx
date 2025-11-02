import { useState, useEffect } from "react";
import { OTPInput } from "@/components/ui/otp-input";
import { SubmitBtn } from "../common/SubmitBtn";

interface OTPVerificationFormProps {
  onVerified: () => void;
}

export function OTPVerificationForm({ onVerified }: OTPVerificationFormProps) {
  const [otp, setOtp] = useState<string>("");
  const [timeLeft, setTimeLeft] = useState<number>(10);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [timeLeft]);

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle OTP verification logic here
    console.log("Verifying OTP:", otp);
    // Move to reset password step after OTP verification
    onVerified();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <form onSubmit={handleVerifyOtp} className="space-y-6">
      {/* OTP Input */}
      <div className="flex flex-col items-center">
        <div className="inline-flex flex-col gap-4">
          <OTPInput
            length={5}
            value={otp}
            onChange={setOtp}
            onComplete={(value) => console.log("OTP Complete:", value)}
          />
          {/* Timer Display - Below Input */}
          <div className="flex justify-between items-center  text-base font-secondary text-generic-white/60">
            <div>
              Expires in <span className=" font-semibold mx-1">{timeLeft}</span>
              sec
            </div>
            <div className="">{formatTime(timeLeft)}</div>
          </div>
        </div>
      </div>

      {/* Verify Button */}
      <SubmitBtn disabled={otp.length !== 5}>Verify Code</SubmitBtn>
    </form>
  );
}
