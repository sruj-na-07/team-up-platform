// import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import {
  signInWithPopup,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "../lib/firebase";
import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";


export default function Login() {
  const [error, setError] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const googleProvider = new GoogleAuthProvider();

  // 🔹 Google Sign-In
  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (!userDoc.exists()) {
        await setDoc(doc(db, "users", user.uid), {
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
          skills: [],
          availability: [],
          experience: "beginner",
          interests: [],
          bio: "",
          createdAt: new Date().toISOString(),
        });
      }
      navigate("/profile");
    } catch (err) {
      setError("Failed to sign in with Google");
      console.error(err);
    }
  };

  // 🔹 Email/Password Auth
  const handleEmailAuth = async (e) => {
  e.preventDefault();
  setError("");
  try {
    let userCredential;
    if (isSignup) {
      // create user in Firebase Auth
      userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // create Firestore user doc
      await setDoc(doc(db, "users", user.uid), {
        email: user.email || "",
        displayName: user.displayName || email.split("@")[0],
        photoURL:
          user.photoURL ||
          "https://cdn-icons-png.flaticon.com/512/3135/3135715.png", // fallback avatar
        skills: [],
        availability: [],
        experience: "beginner",
        interests: [],
        bio: "",
        createdAt: new Date().toISOString(),
      });

      // update Firebase Auth profile (displayName & photoURL)
      await updateProfile(user, {
        displayName: user.displayName || email.split("@")[0],
        photoURL:
          user.photoURL ||
          "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
      });
    } else {
      // sign-in flow
      await signInWithEmailAndPassword(auth, email, password);
    }

    // go to profile after successful sign-up/sign-in
    navigate("/profile");
  } catch (err) {
    console.error("Email auth error:", err);
    // show a readable message
    setError(err.message || "Authentication failed");
  }
};


  return (
    <div className="mt-20">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md space-y-8 rounded-2xl bg-white p-8 shadow-2xl border border-gray-100"
        >
          {/* Header */}
          <div className="text-center">
            <motion.h2
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-4xl font-bold tracking-tight text-purple-800"
            >
              TeamUp
            </motion.h2>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-3 text-gray-600"
            >
              {isSignup
                ? "Create your account to find amazing teammates!"
                : "Sign in to find your perfect hackathon team!"}
            </motion.p>
          </div>

          {/* Email + Password Form */}
          <motion.form
            onSubmit={handleEmailAuth}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <input
              type="email"
              placeholder="Email"
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="submit"
              className="w-full bg-purple-800 text-white py-2 rounded-lg hover:bg-purple-400 transition"
            >
              {isSignup ? "Sign Up" : "Sign In"}
            </button>
          </motion.form>

          {/* Divider */}
          <div className="flex items-center justify-center my-2">
            <span className="text-gray-400 text-sm">or</span>
          </div>

          {/* Google Button */}
          <button
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center border border-gray-300 rounded-lg py-2 text-gray-700 font-medium hover:bg-gray-100 transition"
          >
            <FcGoogle className="mr-2 h-5 w-5" />
            Continue with Google
          </button>

          {/* Error Message */}
          {error && (
            <motion.p
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center text-sm text-red-600 bg-red-50 p-2 rounded-lg"
            >
              {error}
            </motion.p>
          )}

          {/* Toggle Sign In / Sign Up */}
          <p className="text-center text-sm text-gray-600 mt-4">
            {isSignup ? "Already have an account?" : "Don’t have an account?"}
            <button
              type="button"
              onClick={() => setIsSignup(!isSignup)}
              className="ml-1 text-purple-800 font-medium hover:underline"
            >
              {isSignup ? "Sign In" : "Sign Up"}
            </button>
          </p>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center text-xs text-gray-500 mt-4"
          >
            By signing in, you agree to our{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Privacy Policy
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
