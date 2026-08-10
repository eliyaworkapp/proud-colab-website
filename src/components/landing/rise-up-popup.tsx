"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { riseUpPopupContent } from "@/content/rise-up-popup";
import {
  hasAnsweredRiseUpCta,
  markRiseUpCtaAnswered,
} from "@/lib/rise-up-popup";

const OPEN_DELAY_MS = 400;

function FreeBadge() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-3 right-12 z-10 flex size-16 items-center justify-center sm:top-4 sm:right-14 sm:size-20"
    >
      <div className="absolute inset-0 bg-proud-yellow [mask-image:url('/img/star.png')] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]" />
      <span className="relative text-[0.65rem] font-extrabold uppercase tracking-tight text-proud-navy sm:text-xs">
        {riseUpPopupContent.freeLabel}
      </span>
    </div>
  );
}

function ConferenceIllustration({ className }: { className?: string }) {
  return (
    <Image
      src="/img/rise-up-conference.png"
      alt={riseUpPopupContent.illustrationAlt}
      width={1024}
      height={1024}
      className={className}
    />
  );
}

export function RiseUpPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (hasAnsweredRiseUpCta()) {
      return;
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, OPEN_DELAY_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  function handleCtaClick() {
    markRiseUpCtaAnswered();
    setOpen(false);
  }

  const { headline } = riseUpPopupContent;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        overlayClassName="z-[60]"
        className="z-[60] max-w-4xl gap-0 overflow-hidden rounded-3xl border-proud-navy/10 bg-proud-light-blue p-0 shadow-2xl sm:max-w-4xl"
      >
        <FreeBadge />

        <div className="grid max-h-[calc(100vh-2rem)] overflow-y-auto lg:max-h-[min(90vh,44rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:overflow-hidden">
          <div className="flex flex-col gap-4 p-6 pb-8 sm:p-8 lg:justify-center">
            <Image
              src="/img/rise-up-branding.png"
              alt={riseUpPopupContent.brandingAlt}
              width={320}
              height={120}
              className="h-auto w-full max-w-[16rem] sm:max-w-[18rem]"
              priority
            />

            <div className="lg:hidden">
              <ConferenceIllustration className="mx-auto h-auto w-full max-w-sm" />
            </div>

            <DialogTitle className="sr-only">
              {riseUpPopupContent.dialogTitle}
            </DialogTitle>

            <p className="text-xl font-extrabold uppercase leading-tight tracking-tight text-proud-navy sm:text-2xl">
              <span className="text-proud-orange">{headline.accentStart}</span>{" "}
              <span className="text-proud-gold">{headline.middle}</span>{" "}
              <span className="text-proud-orange">{headline.accentEnd}</span>
            </p>

            <DialogDescription className="text-base italic text-proud-navy sm:text-lg">
              {riseUpPopupContent.subheadline}
            </DialogDescription>

            <div className="mt-2 flex flex-col gap-2">
              <Button
                variant="proud"
                size="cta"
                className="w-full sm:w-auto"
                asChild
              >
                <Link
                  href={riseUpPopupContent.href}
                  onClick={handleCtaClick}
                >
                  {riseUpPopupContent.cta}
                </Link>
              </Button>
              <p className="text-sm font-medium text-proud-navy">
                {riseUpPopupContent.meta}
              </p>
            </div>
          </div>

          <div className="relative hidden min-h-0 bg-proud-mint/40 lg:block">
            <ConferenceIllustration className="h-full w-full object-cover object-center" />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
