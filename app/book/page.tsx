import type { Metadata } from "next";
import BookPage from "@/components/BookPage";

export const metadata: Metadata = {
  title: "Book Your Visit — Zuri Clinics",
  description: "Pick a date, time, location and treatment. We confirm on WhatsApp. Ajah, Lagos and Dawaki, Abuja.",
};

export default function Page() {
  return <BookPage />;
}
