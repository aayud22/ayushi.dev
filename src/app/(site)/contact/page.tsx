import { pageMetadata } from "@/lib/site";
import CursorRings from "@/components/ui/CursorRings";
import { PageLayout } from "@/components/layout/PageLayout";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata = pageMetadata({
  title: "Contact | Ayushi Diyora",
  description:
    "Contact Ayushi Diyora about full-time remote roles. Full Stack Developer based in Surat, India (IST).",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <PageLayout>
      <main className="w-full flex-1">
        <CursorRings />
        <ContactSection pageTitle="Contact Ayushi Diyora" />
      </main>
    </PageLayout>
  );
}
