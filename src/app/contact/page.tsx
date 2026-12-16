import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInformation } from "@/components/contact/ContactInformation";
import { PageHero } from "@/components/shared/PageHero";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Budget Inn | Motel Rates in Waynesboro, VA",
  description:
    "Call Budget Inn at (540) 649-7026 or send an inquiry about daily stays, weekly stays and room rates in Waynesboro, Virginia.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Budget Inn"
        subtitle="Get in touch for room rates, availability and general inquiries."
        photo={{
          src: "/images/banners/contact-banner.webp",
          alt: "Motel entrance with a red awning beside two floors of rooms",
          placeholder: true,
        }}
      />
      <section className="bg-mist section-space">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <ContactInformation />
          <ContactForm />
        </div>
      </section>
    </>
  );
}
