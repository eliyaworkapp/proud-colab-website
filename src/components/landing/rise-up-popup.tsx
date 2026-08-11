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

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        overlayClassName="z-[60]"
        closeButtonClassName="right-3 top-3 rounded-full bg-white/70 p-1.5 text-proud-navy opacity-100"
        className="z-[60] max-w-3xl gap-0 overflow-hidden rounded-2xl border-proud-navy/10 bg-proud-riseup-bg p-0 shadow-2xl sm:max-w-2xl lg:max-w-[44rem]"
      >
        <div className="max-h-[92vh] overflow-y-auto px-3 py-3 sm:px-4 sm:py-4 lg:px-5 lg:py-5">
          <img
            src={riseUpPopupContent.lockupSrc}
            alt={riseUpPopupContent.lockupAlt}
            className="mx-auto block h-auto w-full max-w-[20rem] sm:max-w-[28rem] lg:max-w-[min(100%,30rem)]"
          />

          <div className="mt-2 grid gap-3 lg:mt-3 lg:grid-cols-[2fr_3.5fr] lg:gap-x-4 lg:gap-y-0">
            <div className="flex flex-col lg:min-h-[23rem] lg:justify-between">
              <div className="lg:hidden">
                <Image
                  src={riseUpPopupContent.illustrationSrc}
                  alt={riseUpPopupContent.illustrationAlt}
                  width={484}
                  height={504}
                  className="mx-auto h-auto w-full max-w-[24rem] sm:max-w-[26rem]"
                />
              </div>

              <DialogTitle className="sr-only">
                {riseUpPopupContent.dialogTitle}
              </DialogTitle>

              <div>
                <div className="space-y-0.5 text-xl font-extrabold uppercase leading-[1.1] tracking-tight text-proud-orange sm:text-2xl lg:text-[1.65rem]">
                  {riseUpPopupContent.headlineLines.map((line) => (
                    <p key={line.lead}>
                      {line.lead}
                      {line.emphasis ? (
                        <>
                          {" "}
                          <em className="font-extrabold italic">
                            {line.emphasis}
                          </em>
                        </>
                      ) : null}
                    </p>
                  ))}
                </div>

                <DialogDescription asChild>
                  <div className="mt-2 text-base italic leading-snug text-proud-navy lg:mt-2.5 lg:text-[1.05rem]">
                    {riseUpPopupContent.subheadlineLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </DialogDescription>
              </div>

              <div className="mt-4 lg:mt-0">
                <div className="flex items-end gap-2 sm:gap-3">
                  <Button
                    variant="proud"
                    size="cta"
                    className="shrink-0"
                    asChild
                  >
                    <Link
                      href={riseUpPopupContent.href}
                      onClick={handleCtaClick}
                    >
                      {riseUpPopupContent.cta}
                    </Link>
                  </Button>
                  <img
                    src={riseUpPopupContent.flowerSrc}
                    alt={riseUpPopupContent.flowerAlt}
                    width={122}
                    height={150}
                    aria-hidden={riseUpPopupContent.flowerAlt === ""}
                    className="h-14 w-auto shrink-0 object-contain sm:h-16 lg:h-[3.75rem]"
                  />
                </div>
                <p className="mt-1.5 text-sm font-semibold text-proud-navy lg:text-[0.95rem]">
                  {riseUpPopupContent.meta}
                </p>
              </div>
            </div>

            <div className="hidden lg:flex lg:items-end lg:justify-end lg:-mb-2 lg:-mr-2">
              <Image
                src={riseUpPopupContent.illustrationSrc}
                alt={riseUpPopupContent.illustrationAlt}
                width={484}
                height={504}
                className="h-auto w-full max-h-[min(28rem,58vh)] object-contain object-bottom"
              />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
