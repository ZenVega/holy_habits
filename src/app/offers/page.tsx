import type { Metadata } from "next";
import Offers from "@/components/Offers";

export const metadata: Metadata = {
  title: "Offers",
  description:
    "Yogastunden in Diez und Elz, Einzelstunden und Präventionskurse — die Angebote von Holy Habits.",
  alternates: {
    canonical: "/offers",
  },
};

export default function OffersPage() {
  return <Offers />;
}
