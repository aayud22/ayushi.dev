import type { Metadata } from "next";
import TestimonialForm from "./TestimonialForm";

export const metadata: Metadata = {
  title: "Submit a Review | Ayushi Diyora",
  robots: { index: false, follow: true },
};

export default function ReviewPage() {
  return <TestimonialForm />;
}
