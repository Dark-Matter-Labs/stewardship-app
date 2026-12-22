"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";

const PROVIDERS = [
  { id: "github", label: "GitHub", color: "#333" },
  { id: "google", label: "Google", color: "#db4437" },
];

export default function SignInButtons({ callbackUrl }: { callbackUrl: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSignIn(provider: string) {
    setIsLoading(true);
    setError("");
    try {
      await signIn(provider, { callbackUrl });
    } catch (error) {
      console.error("Provider sign in error:", error);
      setError("An error occurred during sign in. Please try again.");
      setIsLoading(false);
    }
  }

  return (
    <>
      {error && (
        <div role="alert" style={{ color: "red", marginBottom: "1rem" }}>
          {error}
        </div>
      )}
      <div style={{ marginTop: "2rem" }}>
        <h3>Sign in with:</h3>
        {PROVIDERS.map(({ id, label, color }) => (
          <button
            key={id}
            onClick={() => handleSignIn(id)}
            disabled={isLoading}
            style={{
              padding: "0.5rem 1rem",
              backgroundColor: color,
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              margin: "0.5rem",
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </>
  );
}
