import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import AppleProvider from "next-auth/providers/apple";
//import EmailProvider from "next-auth/providers/email";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    AppleProvider({
      clientId: process.env.APPLE_CLIENT_ID!,
      clientSecret: process.env.APPLE_CLIENT_SECRET!,
    }),
    //EmailProvider({
    //  server: process.env.EMAIL_SERVER, // optional — set later if you want email magic links
    //  from: process.env.EMAIL_FROM,
    //}),
    
  ],
  secret: process.env.NEXTAUTH_SECRET,
  debug: true, // 👈 add this line
});

export { handler as GET, handler as POST };
