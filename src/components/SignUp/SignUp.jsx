import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  register,
  clearError,
  clearMessage,
} from "../../redux/slices/authSlice";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    termsAgreed: false,
  });
  const [validationErrors, setValidationErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, message } = useSelector((state) => state.auth);

  useEffect(() => {
    // Clear errors when component unmounts
    return () => {
      dispatch(clearError());
      dispatch(clearMessage());
    };
  }, [dispatch]);

  useEffect(() => {
    // Show success message and redirect
    if (message) {
      setTimeout(() => {
        dispatch(clearMessage());
      }, 3000);
    }
  }, [message, dispatch]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear validation error for this field
    if (validationErrors[name]) {
      setValidationErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const errors = {};

    // Username validation
    if (!formData.username.trim()) {
      errors.username = "Username is required";
    } else if (formData.username.length < 3) {
      errors.username = "Username must be at least 3 characters";
    } else if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) {
      errors.username =
        "Username can only contain letters, numbers, and underscores";
    }

    // Email validation
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = "Please enter a valid email";
    }

    // Password validation
    if (!formData.password) {
      errors.password = "Password is required";
    } else if (formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      errors.password =
        "Password must contain uppercase, lowercase, and number";
    }

    // Terms validation
    if (!formData.termsAgreed) {
      errors.termsAgreed = "You must agree to terms and conditions";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await dispatch(register(formData)).unwrap();
      // Success - redirect to login page
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      // Error is handled by Redux state
      console.error("Registration failed:", err);
    }
  };

  return (
    <div
      id="register"
      className="min-h-screen w-full flex items-center justify-center lg:bg-[url('images/login/logindesktop.png')] md:bg-[url('images/login/logintab.png')] bg-[url('images/login/loginmobile.png')] bg-cover bg-center"
    >
      <div
        id="register-container"
        className="flex lg:w-136 md:w-110 w-87 lg:p-5 md:p-5 p-3 flex-col items-center lg:gap-10 md:gap-5 gap-4 shrink-0 lg:rounded-2xl md:rounded-2xl rounded-xl bg-white lg:shadow-2xl md:shadow-lg shadow-sm"
      >
        <div
          id="register-header"
          className="flex flex-col items-start lg:gap-1 gap-0.5 self-stretch"
        >
          <h1 className="lg:text-3xl md:text-2xl text-xl text-text font-['Urbanist'] font-bold">
            Create Your Account
          </h1>
          <p className="self-stretch text-text font-['Urbanist'] font-normal lg:text-lg md:text-base text-sm">
            Register to get started with full account access.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          id="register-form"
          className="flex flex-col items-start gap-5 self-stretch"
        >
          <div className="flex flex-col items-start gap-3 self-stretch">
            {/* Username Field */}
            <div className="flex flex-col items-start gap-0.5 self-stretch">
              <div className="flex flex-col items-start gap-0.5 self-stretch">
                <div className="flex w-62 items-start gap-2.5">
                  <label className="lg:text-base text-sm text-text font-['Urbanist'] font-semibold">
                    Username
                  </label>
                </div>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter your username"
                  autoComplete="username"
                  className="flex-1 font-['Urbanist'] lg:text-base text-sm text-accent font-normal lg:p-[8px_16px_8px_20px] p-[8px_12px_8px_12px] items-center gap-2.5 self-stretch rounded-md border border-border bg-foreground focus:outline-primary"
                />
                {validationErrors.username && (
                  <span className="text-red-500 text-xs">
                    {validationErrors.username}
                  </span>
                )}
              </div>
            </div>

            {/* Email Field */}
            <div className="flex flex-col items-start gap-0.5 self-stretch">
              <div className="flex flex-col items-start gap-0.5 self-stretch">
                <div className="flex w-62 items-start gap-2.5">
                  <label className="lg:text-base text-sm text-text font-['Urbanist'] font-semibold">
                    Email
                  </label>
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  className="flex-1 font-['Urbanist'] lg:text-base text-sm text-accent font-normal lg:p-[8px_16px_8px_20px] p-[8px_12px_8px_12px] items-center gap-2.5 self-stretch rounded-md border border-border bg-foreground focus:outline-primary"
                />
                {validationErrors.email && (
                  <span className="text-red-500 text-xs">
                    {validationErrors.email}
                  </span>
                )}
              </div>
            </div>

            {/* Password Field */}
            <div className="flex flex-col items-start gap-0.5 self-stretch">
              <div className="flex flex-col items-start gap-0.5 self-stretch">
                <div className="flex w-62 items-start gap-2.5">
                  <label className="lg:text-base text-sm text-text font-['Urbanist'] font-semibold">
                    Password
                  </label>
                </div>
                <div className="relative flex-1 self-stretch">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="new-password"
                    className="w-full font-['Urbanist'] lg:text-base text-sm text-accent font-normal lg:p-[8px_16px_8px_20px] p-[8px_12px_8px_12px] rounded-md border border-border bg-foreground focus:outline-primary [&::-ms-reveal]:hidden [&::-webkit-credentials-auto-fill-button]:hidden"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer">
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-accent"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4 cursor-pointer" />
                      ) : (
                        <Eye className="w-4 h-4 cursor-pointer" />
                      )}
                    </button>
                  </span>
                </div>
                {validationErrors.password && (
                  <span className="text-red-500 text-xs">
                    {validationErrors.password}
                  </span>
                )}
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="flex flex-col items-start gap-1 self-stretch">
              <label className="flex flex-1 flex-wrap items-center content-center gap-2 lg:text-base md:text-sm text-xs font-semibold font-['Urbanist']">
                <input
                  type="checkbox"
                  name="termsAgreed"
                  checked={formData.termsAgreed}
                  onChange={handleChange}
                  className="w-5 h-5 rounded-sm border-border accent-primary bg-foreground cursor-pointer"
                />
                <span>
                  I agree to the{" "}
                  <span className="text-primary">Terms & Conditions</span>
                </span>
              </label>
              {validationErrors.termsAgreed && (
                <span className="text-red-500 text-xs ml-7">
                  {validationErrors.termsAgreed}
                </span>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-2 px-4 bg-primary rounded-lg cursor-pointer text-foreground lg:text-base md:text-sm text-xs font-semibold font-['Urbanist'] ${
                isLoading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {isLoading ? "Creating Account..." : "Sign Up"}
            </button>

            <p className="text-center lg:text-base md:text-sm text-xs font-normal font-['Urbanist'] self-stretch">
              Already have an account?{" "}
              <Link to="/login" className="text-primary cursor-pointer">
                Login
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
