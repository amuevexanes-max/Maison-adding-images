"use client";

import { useState } from "react";
import { useSupabase } from "../providers";
import { useRouter, useSearchParams } from "next/navigation";

export default function SignupPage() {
  const supabase = useSupabase();
  const router = useRouter();
  const searchParams = useSearchParams();

  const fromPath = searchParams?.get("from") ?? "/";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const buildRedirect = () => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    if (fromPath.startsWith("http://") || fromPath.startsWith("https://")) {
      return fromPath;
    }
    return origin + (fromPath.startsWith("/") ? fromPath : `/${fromPath}`);
  };

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const redirectTo = buildRedirect();

    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectTo,
      },
    });

    if (signUpError) {
      setError(signUpError.message);
    } else {
      alert("Check your email for a confirmation link!");
      router.push("/");
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");

    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const fromPath = searchParams?.get("from") ?? "/";
    const finalRedirect = origin + (fromPath.startsWith("/") ? fromPath : `/${fromPath}`);
    const callbackUrl = `${origin}/auth/callback`;

    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${callbackUrl}?redirect_to=${encodeURIComponent(finalRedirect)}`,
        queryParams: {
          prompt: "select_account", // ✅ Forces Google to show account chooser
        },
      },
    });

    if (oauthError) setError(oauthError.message);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-4">
      <h1 className="text-2xl font-semibold">Sign up</h1>

      <button
        onClick={handleGoogleSignIn}
        className="px-4 py-2 border rounded hover:bg-gray-100"
      >
        Continue with Google
      </button>

      <form onSubmit={handleEmailSignUp} className="flex flex-col space-y-2 w-80">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-2 border rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-2 border rounded"
          required
        />
        <button type="submit" className="p-2 bg-blue-600 text-white rounded">
          Sign Up
        </button>
      </form>

      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
}
