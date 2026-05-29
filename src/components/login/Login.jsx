import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { login, clearError, clearMessage } from "../../redux/slices/authSlice";
import ForgotPassword from "./ForgotPassword";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState(() => {
    const rememberedEmail = sessionStorage.getItem("rememberedEmail") || "";
    const rememberedPassword = sessionStorage.getItem("rememberedPassword") || "";
    return {
      email: rememberedEmail,
      password: rememberedPassword,
      rememberMe: !!rememberedEmail,
    };
  });
  const [validationErrors, setValidationErrors] = useState({});
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading, error, isAuthenticated } = useSelector(
    (state) => state.auth,
  );

  useEffect(() => {
    // Only redirect if authenticated and not in the middle of an error
    if (isAuthenticated && !error) {
      navigate("/allproducts");
    }
  }, [isAuthenticated, navigate, error]);

  useEffect(() => {
    // Clear errors when component unmounts
    return () => {
      dispatch(clearError());
      dispatch(clearMessage());
    };
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      };

      // Auto-fill password when email matches remembered email
      if (name === "email") {
        const rememberedEmail = sessionStorage.getItem("rememberedEmail") || "";
        const rememberedPassword = sessionStorage.getItem("rememberedPassword") || "";
        if (value === rememberedEmail && rememberedPassword) {
          updated.password = rememberedPassword;
        }
      }

      return updated;
    });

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

    // Email validation
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = "Please enter a valid email";
    }

    // Password validation
    if (!formData.password) {
      errors.password = "Password is required";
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
      await dispatch(
        login({
          email: formData.email,
          password: formData.password,
        }),
      ).unwrap();

      // Save or remove email based on Remember Me
      if (formData.rememberMe) {
        sessionStorage.setItem("rememberedEmail", formData.email);
        sessionStorage.setItem("rememberedPassword", formData.password);
      } else {
        sessionStorage.removeItem("rememberedEmail");
        sessionStorage.removeItem("rememberedPassword");
      }
      // Success - user will be redirected by useEffect
    } catch (err) {
      // Error is handled by Redux state
      console.error("Login failed:", err);
    }
  };

  return (
    <div
      id="login"
      className="min-h-screen w-full flex items-center justify-center lg:bg-[url('images/login/logindesktop.png')] md:bg-[url('images/login/logintab.png')] bg-[url('images/login/loginmobile.png')] bg-cover bg-center"
    >
      <div
        id="login-container"
        className="flex lg:w-136 md:w-110 w-87 lg:p-5 md:p-5 p-3 flex-col items-center lg:gap-10 md:gap-5 gap-4 shrink-0 lg:rounded-2xl md:rounded-2xl rounded-xl bg-white lg:shadow-2xl md:shadow-lg shadow-sm"
      >
        <div
          id="login-header"
          className="flex flex-col items-start lg:gap-1 gap-0.5 self-stretch"
        >
          <h1 className="lg:text-3xl md:text-2xl text-xl text-text font-['Urbanist'] font-bold">
            Login To Your Account
          </h1>
          <p className="self-stretch text-text font-['Urbanist'] font-normal lg:text-lg md:text-base text-sm">
            Log in to access your personalized dashboard.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          id="login-form"
          className="flex flex-col items-start gap-5 self-stretch"
        >
          <div className="flex flex-col items-start gap-3 self-stretch">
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
                    autoComplete="current-password"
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

            {/* Remember Me and Forgot Password */}
            <div className="flex items-center justify-between gap-9 self-stretch">
              <label className="flex flex-1 flex-wrap items-center content-center gap-2 lg:text-base md:text-sm text-xs font-semibold font-['Urbanist']">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="w-5 h-5 rounded-sm border-border accent-primary bg-foreground cursor-pointer"
                />
                Remember Me
              </label>

              <div className="flex justify-end items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(true)}
                  className="text-primary text-right lg:text-base md:text-sm text-xs font-semibold font-['Urbanist'] cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
            </div>

            <button
              type="submit"
              onClick={() => navigate("/allproducts")}
              disabled={isLoading}
              className={`w-full py-2 px-4 cursor-pointer bg-primary rounded-lg text-foreground lg:text-base md:text-sm text-xs font-semibold font-['Urbanist'] ${
                isLoading ? "opacity-50 cursor-not-allowed" : ""
              }`}              
            >
              {isLoading ? "Logging in..." : "Login"}
            </button>

            <p className="text-center lg:text-base md:text-sm text-xs font-normal font-['Urbanist'] self-stretch">
              Don't have an account?{" "}
              <Link to="/signup" className="text-primary cursor-pointer">
                Sign Up
              </Link>
            </p>
          </div>
        </form>
      </div>

      {/* Forgot Password Modal */}
      <ForgotPassword
        isOpen={showForgotPassword}
        onClose={() => setShowForgotPassword(false)}
      />
    </div>
  );
};

export default Login;
