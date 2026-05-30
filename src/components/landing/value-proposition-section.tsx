import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function ValuePropositionSection() {
  return (
    <section id="job-dating" className="bg-proud-dark-blue text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-16 lg:flex-row lg:gap-16 lg:px-8 lg:py-24">
        <div className="flex w-full flex-col items-start gap-6 lg:w-1/2">
          <p className="text-base sm:text-lg">
            Unlock innovation, creativity, and joy by
          </p>
          <h2 className="text-balance text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
            Valuing Skills Over Stereotypes
          </h2>
          <Button variant="proud" size="cta" className="h-auto min-h-11 w-full py-3 sm:w-auto" asChild>
            <Link href="#contact">Sign Up</Link>
          </Button>
        </div>

        <div className="w-full lg:w-1/2">
          <Image
            src="/img/skills-over-stereotypes.png"
            alt="Hand holding a smartphone with Proud job matching interface"
            width={640}
            height={520}
            className="mx-auto h-auto w-full max-w-xl lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
