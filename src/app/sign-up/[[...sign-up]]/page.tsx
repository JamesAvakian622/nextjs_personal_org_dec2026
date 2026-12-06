import { SignUp } from "@clerk/nextjs";

export const metadata = {
  title: "Create account",
  description: "Create a My Personal Organizer account to manage your cart and orders.",
  alternates: { canonical: "/sign-up" },
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  return (
    <div className="flex justify-center px-6 py-16">
      <SignUp fallbackRedirectUrl="/account/orders" signInUrl="/sign-in" />
    </div>
  );
}
