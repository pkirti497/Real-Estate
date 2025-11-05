"use client";

import { useState } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";

export default function ModalSection() {
  const [open, setOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(false); // false = signup first, true = login later
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [loggedInCredentials, setLoggedInCredentials] = useState(null);

  const handleChange = (e) => {
    console.log(`Input changed: ${e.target.name} = ${e.target.value}`);
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);

    // Form validation
    if (!formData.email || !formData.password) {
      setMessage("Please fill all fields.");
      console.warn("Missing email or password");
      return;
    }

    if (!isLogin && !formData.name) {
      setMessage("Please enter your full name to sign up.");
      console.warn("Missing name in signup form");
      return;
    }

    // SIGNUP FIRST
    if (!isLogin) {
      console.log("🎉 Signup successful!");
      setMessage("🎉 Signup successful! Now please login.");

      // Save signup credentials for login verification
      setLoggedInCredentials({
        email: formData.email,
        password: formData.password,
      });

      // Switch to login form after signup
      setTimeout(() => {
        console.log("Switching to login form...");
        setIsLogin(true);
        setMessage("");
        setFormData({ name: "", email: "", password: "" });
      }, 1000);
    } else {
      // LOGIN AFTER SIGNUP
      if (
        !loggedInCredentials ||
        formData.email !== loggedInCredentials.email ||
        formData.password !== loggedInCredentials.password
      ) {
        console.log("Email or password doesn't match signup credentials");
        setMessage("⚠️ Incorrect email or password. Please try again.");
        return;
      }

      console.log("✅ Login successful!");
      setMessage("✅ Login successful! Welcome back!");

      // Close modal after successful login
      setTimeout(() => {
        setOpen(false);
        setMessage("");
        setFormData({ name: "", email: "", password: "" });
      }, 1500);
    }
  };

  return (
    <div>
      {/* Button to open modal */}
      <button
        className="hidden md:block bg-white px-8 py-2 rounded-full cursor-pointer font-medium"
        onClick={() => {
          console.log("Signup button clicked → Opening modal");
          setOpen(true);
        }}
      >
        Sign up
      </button>

      {/* Modal */}
      <Dialog open={open} onClose={setOpen} className="relative z-10">
        <DialogBackdrop className="fixed inset-0 bg-gray-500/75 transition-opacity" />

        <div className="fixed inset-0 z-10 flex items-center justify-center p-4">
          <DialogPanel className="relative w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left shadow-xl transition-all">
            <DialogTitle
              as="h3"
              className="text-lg font-semibold text-gray-900 text-center mb-4"
            >
              {isLogin ? "Login Account" : "Create an Account"}
            </DialogTitle>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <input
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder={
                    isLogin ? "Enter your password" : "Create a password"
                  }
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Success or error message */}
              {message && (
                <p
                  className={`text-center text-sm font-medium ${
                    message.includes("⚠️")
                      ? "text-red-600"
                      : "text-green-600"
                  }`}
                >
                  {message}
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-blue-500 text-white rounded-md py-2 text-sm font-semibold hover:bg-purple-500 cursor-pointer transition"
              >
                {isLogin ? "Login" : "Sign Up"}
              </button>
            </form>

            {/* Toggle between login/signup manually */}
            <p className="mt-4 text-sm text-center text-gray-600 cursor-pointer">
              {isLogin ? (
                <>
                  Don’t have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      console.log("User switched to signup manually");
                      setIsLogin(false);
                      setMessage("");
                      setFormData({ name: "", email: "", password: "" });
                    }}
                    className="text-purple-600 hover:underline cursor-pointer"
                  >
                    Sign up
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      console.log("User switched back to login manually");
                      setIsLogin(true);
                      setMessage("");
                      setFormData({ name: "", email: "", password: "" });
                    }}
                    className="text-purple-600 hover:underline cursor-pointer"
                  >
                    Login
                  </button>
                </>
              )}
            </p>

            {/* Close button */}
            <div className="mt-6 text-center">
              <button
                onClick={() => {
                  console.log("Modal closed manually");
                  setOpen(false);
                }}
                className="text-sm text-gray-500 hover:text-gray-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </div>
  );
}
