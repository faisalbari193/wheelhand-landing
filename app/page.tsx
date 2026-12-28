import { ContactForm } from "@/components/contact-form";
import { CustomerView } from "@/components/customer-view";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Pricing } from "@/components/pricing";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <CustomerView />
        <Pricing />
        <Faq />
        <ContactForm />
      </main>
      <SiteFooter />
    </>
  );
}
