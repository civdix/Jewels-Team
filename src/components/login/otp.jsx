"use client"
import { useState, useRef, useEffect } from "react";

export default function OTPPage() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(30);
  const inputsRef = useRef([]);

  useEffect(() => {
    if (timer > 0) {
      const countdown = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(countdown);
    }
  }, [timer]);

  const handleChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 3) {
        inputsRef.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handleSubmit = () => {
    alert("OTP Submitted: " + otp.join(""));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[url('/images/doodle-bg.png')] bg-cover bg-center  p-4">
      <div className="bg-white backdrop-blur-md rounded-2xl shadow-md p-8 w-full max-w-md text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Verify OTP</h1>
        <p className="text-gray-600 mb-6">Enter the 4-digit code sent to your phone/email</p>

        <div className="flex justify-center space-x-4 mb-6">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-14 h-14 text-center text-2xl font-semibold border rounded-xl focus:outline-none focus:ring-1 focus:ring-cta"
            />
          ))}
        </div>

        <button
          onClick={handleSubmit}
          className="w-full py-3 bg-cta text-white font-semibold rounded-xl shadow-sm shadow-gray-600 hover:bg-cta transition"
        >
          Submit
        </button>

        <div className="mt-6 text-sm text-gray-600">
          {timer > 0 ? (
            <p>Resend OTP in <span className="font-semibold text-gray-800">{timer}s</span></p>
          ) : (
            <button
              onClick={() => setTimer(30)}
              className="text-cta font-medium hover:underline"
            >
              Resend OTP
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
