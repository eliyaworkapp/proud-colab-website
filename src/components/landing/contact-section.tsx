import { Button } from "@/components/ui/button";

export function ContactSection() {
  return (
    <section id="contact" className="bg-proud-light-blue">
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-20">
        <h2 className="mb-4 text-2xl font-extrabold uppercase tracking-tight text-proud-dark-blue sm:text-3xl">
          Contact Us
        </h2>
        <p className="mx-auto max-w-xl text-proud-dark-blue/80">
          Ready to transform your workplace culture? Get in touch with the Proud
          Co Lab team.
        </p>
        <Button
          variant="link"
          className="mt-6 text-lg font-semibold text-proud-dark-blue"
          asChild
        >
          <a href="mailto:hello@proudcolab.com">hello@proudcolab.com</a>
        </Button>
      </div>
    </section>
  );
}
