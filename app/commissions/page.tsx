import type { Metadata } from "next";
import { CommissionsPage } from "@/components/commissions/CommissionsPage";

export const metadata: Metadata = {
  title: "Commissions",
  description:
    "Have a place painted in watercolour: a postcard of your trip, a home or wedding venue, or a map of your journey.",
  alternates: { canonical: "/commissions" },
};

export default function Page() {
  return <CommissionsPage />;
}
