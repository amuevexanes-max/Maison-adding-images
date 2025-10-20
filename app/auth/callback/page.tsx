"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function AuthCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Try to extract redirect_to or from params
    const redirectTo =
      searchParams.get("redirect_to") ||
      searchParams.get("from") ||
      "/shop";

    // Decode it safely
    const decoded = decodeURIComponent(redirectTo);

    // Delay to let Supabase store session
    setTimeout(() => {
      router.replace(decoded);
    }, 500);
  }, [router, searchParams]);

  return (
    <div className="flex items-center justify-center h-screen text-lg">
      Redirecting back to where you were...
    </div>
  );
}
