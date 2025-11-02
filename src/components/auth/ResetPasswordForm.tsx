import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { SubmitBtn } from "../common/SubmitBtn";

export function ResetPasswordForm() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password && formData.confirmPassword) {
      if (formData.password === formData.confirmPassword) {
        // Handle password reset logic here
        console.log("Resetting password");
        // Navigate to login page after successful reset
        navigate("/login");
      } else {
        alert("Passwords do not match");
      }
    }
  };

  const inputClassName = "px-3 py-4 text-sm";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Password Field */}
      <div className="relative">
        <Input
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleInputChange}
          className={inputClassName}
          required
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
        >
          {showPassword ? <i>icon</i> : <i>icon</i>}
        </button>
      </div>

      {/* Confirm Password Field */}
      <div className="relative">
        <Input
          type={showConfirmPassword ? "text" : "password"}
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleInputChange}
          className={inputClassName}
          required
        />
        <button
          type="button"
          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
        >
          {showConfirmPassword ? <i>icon</i> : <i>icon</i>}
        </button>
      </div>

      {/* Reset Password Button */}
      <SubmitBtn disabled={!formData.password || !formData.confirmPassword}>
        Reset Password
      </SubmitBtn>

      {/* Login Link */}
      <div className="font-secondary text-center font-medium leading-5"></div>
    </form>
  );
}
