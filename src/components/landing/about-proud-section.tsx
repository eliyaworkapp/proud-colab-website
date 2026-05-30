import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function AboutProudSection() {
  return (
    <section id="for-enterprises" className="bg-proud-dark-blue text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-16 lg:flex-row lg:gap-16 lg:px-8 lg:py-24">
        <div className="flex w-full flex-col items-start gap-6 lg:w-1/2">
          <h2 className="text-balance text-2xl font-extrabold uppercase tracking-tight text-proud-yellow sm:text-3xl md:text-4xl">
            About Proud
          </h2>
          <div className="space-y-4 text-sm leading-relaxed sm:text-base">
            <p>
              Proud Co Lab is a human resources platform built on the belief
              that workplaces thrive when people are seen for who they are and
              what they can do.
            </p>
            <p>
              We combine AI-powered matching, privacy-first hiring, and Proud
              Leadership Coaching to help organisations build cultures where
              diversity is celebrated and talent is valued for skills over
              stereotypes.
            </p>
            <p>
              Founded with a mission to transform workplace culture, we connect
              inclusive employers with exceptional talent across gender,
              culture, ability, age, and identity.
            </p>
          </div>
          <Button variant="proud" size="cta" className="h-auto min-h-11 w-full py-3 sm:w-auto" asChild>
            <Link href="#contact">Meet the Team</Link>
          </Button>
        </div>

        <div className="w-full lg:w-1/2">
          <Image
            src="/img/about-the-team.png"
            alt="Proud Co Lab team members"
            width={640}
            height={520}
            className="mx-auto h-auto w-full max-w-xl lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
