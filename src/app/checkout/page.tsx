import type { Metadata } from "next";
import { CheckoutForm } from "./checkout-form";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Send your Vintie order on WhatsApp. Pick up free in Yaba or get it delivered anywhere in Nigeria.",
  robots: { index: false },
};

export default function CheckoutPage() {
  return <CheckoutForm />;
}
