import { Mail, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/sections/ContactForm";
import { CopyIconButton } from "@/components/ui/CopyIconButton";

// pageTitle: set on the standalone page, where this heading is the page's H1.
export function ContactSection({ pageTitle }: { pageTitle?: string }) {
  return (
    <section id="contact" className="py-16 md:py-24 bg-slate-50 border-t border-slate-200">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-center">
          <div className="w-full md:basis-5/12 md:self-auto">
            {pageTitle ? (
              <h1 className="text-4xl font-bold tracking-tight text-black">
                {pageTitle}
              </h1>
            ) : (
              <h2 className="text-4xl font-bold tracking-tight text-black">
                Let&apos;s <span className="text-slate-400">build</span>
                <br />
                something great together
              </h2>
            )}
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
              Open to full-time remote roles. Based in India (IST), comfortable overlapping with US, UK and Australian time zones.
              If you have a role in mind or any questions, feel free to reach out.
            </p>

            <div className="mt-6 flex flex-col gap-1.5 text-base font-semibold text-slate-900 sm:flex-row sm:flex-wrap sm:items-center">
              <div className="flex items-center gap-1">
                <a
                  className="inline-flex items-center gap-2 hover:underline"
                  href="mailto:aayushid81@gmail.com"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  <span>aayushid81@gmail.com</span>
                </a>
                <CopyIconButton textToCopy="aayushid81@gmail.com" />
              </div>

              <div className="flex items-center gap-1">
                <a
                  className="inline-flex items-center gap-2 hover:underline"
                  href="tel:+918780684875"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  <span>+91 8780684875</span>
                </a>
                <CopyIconButton textToCopy="+918780684875" />
              </div>

            </div>

            <div className="mt-8">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://calendly.com/aayushid81/30min"
                className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
              >
                Book a 30-min Call
              </a>
            </div>
          </div>

          <div className="w-full md:basis-7/12 md:flex-1">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
