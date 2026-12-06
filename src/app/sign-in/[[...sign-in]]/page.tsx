import { SignIn } from "@clerk/nextjs";

export const metadata = {
  title: "Sign in",
  description: "Sign in to your My Personal Organizer account.",
  alternates: { canonical: "/sign-in" },
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return (
    <div className="flex justify-center px-6 py-16">
      <SignIn fallbackRedirectUrl="/account/orders" signUpUrl="/sign-up" />
    </div>
  );
}
