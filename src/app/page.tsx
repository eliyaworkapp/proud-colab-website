"use client";

import { useMemo, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Label } from "@radix-ui/react-label";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import PrimaryNavigation from "@/components/core/navigation/primary-navigation/PrimaryNavigation";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

function LoginForm() {
  const router = useRouter();
  const userType = useSearchParams().get("userType");

  const type = useMemo(
    () => (userType === "talent" ? "Talent" : "Employer"),
    [userType]
  );

  const { register, handleSubmit } = useForm<{ email: string; password: string }>();

  const [passwordVisible, setPasswordVisible] = useState<boolean>(false);

  const onSubmit = (data: { email: string; password: string }) => {
    signInWithEmailAndPassword(auth, data.email, data.password)
      .then(() => {
        router.push("/dashboard");
      })
      .catch((error) => {
        console.log(error);
      });
  };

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

          <div className="grid w-full max-w-lg items-center gap-3 p-4">
            <h1>{type} Login</h1>

            <div>
              <Label className="text-sm" htmlFor="email">
                Email
              </Label>
              <Input
                {...register("email")}
                className="text-lg h-14 rounded-full px-6"
              />
            </div>

            <div>
              <Label className="text-sm" htmlFor="password">
                Password
              </Label>
              <div className="relative">
                <Input
                  type={passwordVisible ? "text" : "password"}
                  className="text-lg h-14 rounded-full px-6"
                  {...register("password")}
                />
                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute right-0 top-1/2 -translate-y-1/2"
                  onClick={() => setPasswordVisible(!passwordVisible)}
                >
                  <Icon icon="iconamoon:eye" />
                </Button>
              </div>
            </div>

            <Link href="/" className="underline">
              Forgot Password
            </Link>

            <Button
              className="h-14 rounded-full text-lg"
              onClick={handleSubmit(onSubmit)}
            >
              Sign In
            </Button>

            <p>
              Don&apos;t have an account?{" "}
              <Link href="/register" className="font-bold">
                Register Now
              </Link>
            </p>

            <Separator className="my-4" />

            <div className="grid grid-cols-3 items-center gap-4">
              <Button variant="outline" className="h-14 rounded-full">
                <Image
                  src="/social/google.svg"
                  alt="Google"
                  width={20}
                  height={20}
                />
                Google
              </Button>

              <Button variant="outline" className="h-14 rounded-full">
                <Image
                  src="/social/facebook.svg"
                  alt="Facebook"
                  width={20}
                  height={20}
                />
                Facebook
              </Button>

              <Button variant="outline" className="h-14 rounded-full">
                <Image
                  src="/social/linkedin.svg"
                  alt="LinkedIn"
                  width={20}
                  height={20}
                />
                LinkedIn
              </Button>
            </div>

            <Button
              onClick={() =>
                router.push(
                  `/?userType=${type === "Talent" ? "employer" : "talent"}`
                )
              }
              variant="outline"
              className="gap-1 h-14 rounded-full"
            >
              <span className="text-lg">Take me to</span>
              <b className="text-lg">{type} Sign In</b>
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
      <LoginForm />
    </Suspense>
  );
}
