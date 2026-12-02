import type { Metadata } from "next";
import { About } from "@/components/home/About";
import { Brands } from "@/components/home/Brands";
import { Categories } from "@/components/home/Categories";
import { ContactCta } from "@/components/home/ContactCta";
import { Hero } from "@/components/home/Hero";
import { getCategories, getManufacturers } from "@/lib/catalogue";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories categories={getCategories()} />
      <Brands brands={getManufacturers()} />
      <About />
      <ContactCta />
    </>
  );
}
