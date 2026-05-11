"use client";

import { useMemo, Suspense } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import PrimaryNavigation from "@/components/core/navigation/primary-navigation/PrimaryNavigation";
import { useRouter, useSearchParams } from "next/navigation";

function LandingContent() {
  const router = useRouter();
  const userType = useSearchParams().get("userType");

  const type = useMemo(
    () => (userType === "talent" ? "Talent" : "Employer"),
    [userType]
  );

  return (
    <div className="py-8 flex flex-col justify-between min-h-screen relative overflow-hidden">
      {/* balls */}
      <div className="opacity-20 -z-10 absolute w-[1100px] h-[1100px] -right-2/5 -top-3/5 rounded-full bg-[radial-gradient(circle,#F129D2,transparent)] blur-[160px]"></div>
      <div className="opacity-20 -z-10 absolute w-[1100px] h-[1100px] -left-1/5 -bottom-3/5 rounded-full bg-[radial-gradient(circle,#F129D2,transparent)] blur-[160px]"></div>

      <div className="flex flex-col gap-8">
        <div className="flex container mx-auto justify-between">
          <Image
            src="/branding/logo.svg"
            alt="Proud Logo"
            width={164}
            height={60}
          />

          <PrimaryNavigation />
        </div>
        <div className="flex container mx-auto gap-8">
          <div>
            <Image
              src={`/images/${type.toLowerCase()}-login.png`}
              alt="Employer Login"
              width={500}
              height={770}
              className="hidden md:block"
            />
          </div>

          <div className="grid w-full max-w-lg items-center gap-4 p-4">
            <h1>{type} Portal</h1>
            <p className="text-muted-foreground">
              Proud Colab helps inclusive teams connect, collaborate, and grow.
              Explore the dashboard preview to see what&apos;s coming next.
            </p>
            <Button
              className="h-14 rounded-full text-lg"
              onClick={() => router.push("/dashboard")}
            >
              Open Dashboard Preview
            </Button>

            <Button
              onClick={() =>
                router.push(
                  `/?userType=${type === "Talent" ? "employer" : "talent"}`
                )
              }
              variant="outline"
              className="gap-1 h-14 rounded-full"
            >
              <span className="text-lg">Switch to</span>
              <b className="text-lg">{type === "Talent" ? "Employer" : "Talent"} Portal</b>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="py-8 flex flex-col justify-between min-h-screen relative overflow-hidden">
        <div className="flex flex-col gap-8">
          <div className="flex container mx-auto justify-between">
            <Image
              src="/branding/logo.svg"
              alt="Proud Logo"
              width={164}
              height={60}
            />
            <PrimaryNavigation />
          </div>
          <div className="flex container mx-auto gap-8">
            <div className="grid w-full max-w-lg items-center gap-3 p-4">
              <div className="animate-pulse">
                <div className="h-8 bg-gray-200 rounded mb-4"></div>
                <div className="h-14 bg-gray-200 rounded-full mb-4"></div>
                <div className="h-14 bg-gray-200 rounded-full mb-4"></div>
                <div className="h-14 bg-gray-200 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    }>
      <LandingContent />
    </Suspense>
  );
}
