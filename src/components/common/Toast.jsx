import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearError, clearMessage } from "../../redux/slices/authSlice";
import { X, CheckCircle, AlertCircle } from "lucide-react";

const Toast = () => {
  const dispatch = useDispatch();
  const { error, message } = useSelector((state) => state.auth);
  const hasMessage = !!(error || message);
  const [progress, setProgress] = useState(hasMessage ? 100 : 0);

  useEffect(() => {
    if (error || message) {
      // Progress bar animation
      const duration = 5000; // 5 seconds
      const interval = 100; // Update every 100ms
      const decrement = (interval / duration) * 100;

      const progressTimer = setInterval(() => {
        setProgress((prev) => {
          const newProgress = prev - decrement;
          if (newProgress <= 0) {
            clearInterval(progressTimer);
            return 0;
          }
          return newProgress;
        });
      }, interval);

      // Auto dismiss after 12 seconds
      const dismissTimer = setTimeout(() => {
        if (error) dispatch(clearError());
        if (message) dispatch(clearMessage());
      }, duration);

      return () => {
        clearInterval(progressTimer);
        clearTimeout(dismissTimer);
      };
    }
  }, [error, message, dispatch]);

  const handleClose = () => {
    if (error) dispatch(clearError());
    if (message) dispatch(clearMessage());
  };

  if (!hasMessage) return null;

  const isError = !!error;
  const displayMessage = error || message;

  return (
    <div className="fixed top-4 right-4 z-9999 animate-slideIn">
      <div
        className={`min-w-80 max-w-96 rounded-lg shadow-lg overflow-hidden ${
          isError
            ? "bg-red-50 border border-red-200"
            : "bg-green-50 border border-green-200"
        }`}
      >
        <div className="p-4 flex items-start gap-3">
          {/* Icon */}
          <div className="shrink-0 mt-0.5">
            {isError ? (
              <AlertCircle className="w-5 h-5 text-red-600" />
            ) : (
              <CheckCircle className="w-5 h-5 text-green-600" />
            )}
          </div>

          {/* Message */}
          <div className="flex-1 min-w-0">
            <p
              className={`text-sm font-semibold font-['Urbanist'] ${
                isError ? "text-red-800" : "text-green-800"
              }`}
            >
              {isError ? "Error" : "Success"}
            </p>
            <p
              className={`text-sm font-['Urbanist'] mt-1 ${
                isError ? "text-red-700" : "text-green-700"
              }`}
            >
              {displayMessage}
            </p>
          </div>

          {/* Close Button */}
          <button
            onClick={handleClose}
            className={`shrink-0 p-1 rounded-md transition-colors ${
              isError
                ? "hover:bg-red-100 text-red-600"
                : "hover:bg-green-100 text-green-600"
            }`}
            aria-label="Close notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Progress Bar */}
        <div
          className={`h-1 transition-all duration-50 ease-linear ${
            isError ? "bg-red-600" : "bg-green-600"
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default Toast;
