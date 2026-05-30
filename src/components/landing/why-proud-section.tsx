import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: "/img/build-for-inclusion.png",
    title: "Built for Inclusion",
    description:
      "We connect talent across gender, culture, ability, age, and identity with organisations that celebrate diversity.",
  },
  {
    id: "proud-leadership-coaching",
    icon: "/img/proud-leadership-coaching.png",
    title: "Proud Leadership Coaching",
    description:
      "Beyond hiring, we help teams build inclusive cultures that drive growth and long-term impact.",
  },
  {
    icon: "/img/privacy-first-matching.png",
    title: "Privacy-First Matching",
    description:
      "Anonymous profiles give talent the freedom to explore opportunities safely and be recognised for their skills, not labels.",
  },
  {
    icon: "/img/smart-discovery.png",
    title: "Smart Discovery",
    description:
      "Our AI minimises bias and streamlines hiring, saving time while finding the best fit.",
  },
];

export function WhyProudSection() {
  return (
    <section id="why-proud" className="bg-proud-light-blue">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <h2 className="mb-8 text-balance text-center text-2xl font-extrabold uppercase tracking-tight text-proud-dark-blue sm:mb-12 sm:text-3xl md:text-4xl lg:mb-16">
          Why Proud?
        </h2>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-12 md:gap-y-12 lg:gap-x-16 lg:gap-y-14">
          {features.map((feature) => (
            <Card
              key={feature.title}
              id={feature.id}
              className="border-none bg-transparent py-0 shadow-none"
            >
              <CardContent className="flex flex-col items-center px-0 text-center">
                <div className="mb-4 flex size-20 items-center justify-center rounded-xl border border-proud-dark-blue p-3.5 sm:size-24 sm:p-4">
                  <Image
                    src={feature.icon}
                    alt=""
                    width={72}
                    height={72}
                    className="h-auto w-full max-w-14 object-contain sm:max-w-16"
                  />
                </div>
                <CardTitle className="mb-2 text-base font-bold text-proud-dark-blue sm:text-lg">
                  {feature.title}
                </CardTitle>
                <CardDescription className="max-w-xs text-sm leading-relaxed text-proud-dark-blue sm:max-w-sm sm:text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
