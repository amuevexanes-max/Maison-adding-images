import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const redirectTo = searchParams.get("redirect_to") || "/";

  // After Supabase finishes its redirect, send user to final destination
  return NextResponse.redirect(redirectTo);
}
