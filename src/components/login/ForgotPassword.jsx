import React, { useState, useRef, useEffect } from "react";
import { X, Mail, Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { useDispatch } from "react-redux";
import { setAuthError, setAuthMessage, clearError, clearMessage } from "../../redux/slices/authSlice";
import api from "../../redux/api/apiConfig";

const ForgotPassword = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: New Password
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  const dispatch = useDispatch();
  const otpRefs = useRef([]);

  const showError = (msg) => {
    dispatch(clearMessage());
    dispatch(setAuthError(msg));
  };
  const showSuccess = (msg) => {
    dispatch(clearError());
    dispatch(setAuthMessage(msg));
  };

  // Resend timer countdown
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  // Reset state when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      setStep(1);
      setEmail("");
      setOtp(["", "", "", "", "", ""]);
      setNewPassword("");
      setConfirmPassword("");
      dispatch(clearError());
      dispatch(clearMessage());
      setResendTimer(0);
      setShowPassword(false);
      setShowConfirmPassword(false);
    }
  }, [isOpen, dispatch]);

  // Step 1: Send OTP to email
  const handleSendOtp = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      showError("Email is required");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      showError("Please enter a valid email");
      return;
    }

    setIsLoading(true);
    try {
      const response = await api.post("/auth/forgot-password", { email });
      showSuccess(response.data.message);
      setStep(2);
      setResendTimer(60);
    } catch (err) {
      showError(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setIsLoading(false);
    }
  };

  // OTP input handling
  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Take only last digit
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (pastedData.length === 6) {
      const newOtp = pastedData.split("");
      setOtp(newOtp);
      otpRefs.current[5]?.focus();
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    const otpString = otp.join("");
    if (otpString.length !== 6) {
      showError("Please enter the complete 6-digit OTP");
      return;
    }

    setIsLoading(true);
    try {
      await api.post("/auth/verify-otp", { email, otp: otpString });
      showSuccess("OTP verified successfully");
      setStep(3);
    } catch (err) {
      showError(err.response?.data?.message || "Invalid OTP");
    } finally {
      setIsLoading(false);
    }
  };

  // Resend OTP
  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    setIsLoading(true);
    try {
      await api.post("/auth/forgot-password", { email });
      showSuccess("New OTP sent to your email");
      setOtp(["", "", "", "", "", ""]);
      setResendTimer(60);
      otpRefs.current[0]?.focus();
    } catch (err) {
      showError(err.response?.data?.message || "Failed to resend OTP");
    } finally {
      setIsLoading(false);
    }
  };

  // Step 3: Reset Password
  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (!newPassword) {
      showError("Password is required");
      return;
    }
    if (newPassword.length < 6) {
      showError("Password must be at least 6 characters");
      return;
    }
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(newPassword)) {
      showError("Password must contain uppercase, lowercase & a number");
      return;
    }
    if (newPassword !== confirmPassword) {
      showError("Passwords do not match");
      return;
    }

    setIsLoading(true);
    try {
      const otpString = otp.join("");
      await api.post("/auth/reset-password", {
        email,
        otp: otpString,
        newPassword,
      });
      showSuccess("Password reset successfully! You can now login.");
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (err) {
      showError(err.response?.data?.message || "Failed to reset password");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl lg:w-115 md:w-105 w-85 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div className="flex items-center gap-2">
            {step > 1 && step < 3 && (
              <button
                onClick={() => {
                  setStep(step - 1);
                  dispatch(clearError());
                  dispatch(clearMessage());
                }}
                className="text-accent hover:text-text transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <h2 className="lg:text-xl md:text-lg text-base font-bold font-['Urbanist'] text-text">
              {step === 1 && "Forgot Password"}
              {step === 2 && "Verify OTP"}
              {step === 3 && "Reset Password"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-accent hover:text-text transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-2 px-5 pt-4">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`flex-1 h-1.5 rounded-full transition-all duration-300 ${
                s <= step ? "bg-primary" : "bg-border"
              }`}
            />
          ))}
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Step 1: Email Input */}
          {step === 1 && (
            <form onSubmit={handleSendOtp} className="flex flex-col gap-4">
              <p className="text-secondary lg:text-sm text-xs font-['Urbanist']">
                Enter your registered email address. We'll send you a 6-digit
                OTP to verify your identity.
              </p>
              <div className="flex flex-col gap-1">
                <label className="lg:text-base text-sm text-text font-['Urbanist'] font-semibold">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    autoFocus
                    className="w-full pl-10 pr-4 py-2.5 font-['Urbanist'] lg:text-base text-sm text-accent font-normal rounded-lg border border-border bg-foreground focus:outline-primary"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-2.5 px-4 cursor-pointer bg-primary rounded-lg text-foreground lg:text-base text-sm font-semibold font-['Urbanist'] transition-opacity ${
                  isLoading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {isLoading ? "Sending..." : "Send OTP"}
              </button>
            </form>
          )}

          {/* Step 2: OTP Input */}
          {step === 2 && (
            <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4">
              <p className="text-secondary lg:text-sm text-xs font-['Urbanist']">
                Enter the 6-digit code sent to{" "}
                <span className="font-semibold text-text">{email}</span>
              </p>
              <div className="flex flex-col items-center gap-1">
                <label className="self-start lg:text-base text-sm text-text font-['Urbanist'] font-semibold">
                  OTP Code
                </label>
                <div className="flex gap-2 justify-center">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => (otpRefs.current[index] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      onPaste={index === 0 ? handleOtpPaste : undefined}
                      autoFocus={index === 0}
                      className="lg:w-12 lg:h-12 w-10 h-10 text-center lg:text-xl text-lg font-bold font-['Urbanist'] rounded-lg border border-border bg-foreground focus:outline-primary focus:border-primary transition-all"
                    />
                  ))}
                </div>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-2.5 px-4 cursor-pointer bg-primary rounded-lg text-foreground lg:text-base text-sm font-semibold font-['Urbanist'] transition-opacity ${
                  isLoading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {isLoading ? "Verifying..." : "Verify OTP"}
              </button>
              <p className="text-center text-sm font-['Urbanist'] text-secondary">
                Didn't receive?{" "}
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={resendTimer > 0 || isLoading}
                  className={`font-semibold cursor-pointer ${
                    resendTimer > 0
                      ? "text-accent cursor-not-allowed"
                      : "text-primary"
                  }`}
                >
                  {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend OTP"}
                </button>
              </p>
            </form>
          )}

          {/* Step 3: New Password */}
          {step === 3 && (
            <form
              onSubmit={handleResetPassword}
              className="flex flex-col gap-4"
            >
              <p className="text-secondary lg:text-sm text-xs font-['Urbanist']">
                Create a new password for your account.
              </p>
              <div className="flex flex-col gap-1">
                <label className="lg:text-base text-sm text-text font-['Urbanist'] font-semibold">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    autoFocus
                    autoComplete="new-password"
                    className="w-full pl-10 pr-10 py-2.5 font-['Urbanist'] lg:text-base text-sm text-accent font-normal rounded-lg border border-border bg-foreground focus:outline-primary [&::-ms-reveal]:hidden [&::-webkit-credentials-auto-fill-button]:hidden"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-accent cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="lg:text-base text-sm text-text font-['Urbanist'] font-semibold">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    autoComplete="new-password"
                    className="w-full pl-10 pr-10 py-2.5 font-['Urbanist'] lg:text-base text-sm text-accent font-normal rounded-lg border border-border bg-foreground focus:outline-primary [&::-ms-reveal]:hidden [&::-webkit-credentials-auto-fill-button]:hidden"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-accent cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-2.5 px-4 cursor-pointer bg-primary rounded-lg text-foreground lg:text-base text-sm font-semibold font-['Urbanist'] transition-opacity ${
                  isLoading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {isLoading ? "Resetting..." : "Reset Password"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
