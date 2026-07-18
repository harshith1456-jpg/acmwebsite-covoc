"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { homeAssets } from "@/components/home/assets";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.email("Please enter a valid email"),
  message: z.string().min(10, "Please enter a longer message"),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = async (_data: ContactValues) => {
    await new Promise((r) => setTimeout(r, 600));
    reset();
  };

  return (
    <section
      id="contact"
      className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-5 py-16 md:grid-cols-12 md:gap-24 md:px-20 md:py-20"
    >
      <div className="flex flex-col gap-6 md:col-span-5">
        <p className="text-[14px] font-medium uppercase tracking-[1.4px] text-[var(--acm-muted)]">
          GET IN TOUCH
        </p>
        <h2 className="max-w-[519px] font-[family-name:var(--font-plus-jakarta)] text-[40px] font-semibold leading-[1.05] text-white md:text-[64px] md:leading-[61px]">
          Grow With Our Community
        </h2>
        <p className="max-w-[448px] pt-2 text-[18px] leading-7 text-[var(--acm-muted)]">
          Join a global network of student developers and researchers. Our doors
          are always open to curious minds.
        </p>

        <div className="flex flex-col gap-8 pt-6">
          <div className="flex items-center gap-6">
            <div className="flex size-12 items-center justify-center rounded-full border border-white/10 bg-white/5">
              <span className="relative h-4 w-5 overflow-hidden">
                <Image
                  src={homeAssets.iconEmail}
                  alt=""
                  fill
                  className="object-contain"
                  sizes="20px"
                />
              </span>
            </div>
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[1.2px] text-white/60">
                EMAIL US AT
              </p>
              <a
                href="mailto:acm@vnrvjiet.in"
                className="font-[family-name:var(--font-plus-jakarta)] text-[18px] font-medium leading-7 text-white hover:underline"
              >
                acm@vnrvjiet.in
              </a>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex size-12 items-center justify-center rounded-full border border-white/10 bg-white/5">
              <span className="relative h-5 w-4 overflow-hidden">
                <Image
                  src={homeAssets.iconLocation}
                  alt=""
                  fill
                  className="object-contain"
                  sizes="16px"
                />
              </span>
            </div>
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[1.2px] text-white/60">
                FIND US AT
              </p>
              <p className="font-[family-name:var(--font-plus-jakarta)] text-[18px] font-medium leading-7 text-white">
                VNRVJIET, Hyderabad, TS
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="md:col-span-6 md:col-start-7">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col gap-6 rounded-[32px] border border-white/20 bg-white/[0.03] p-6 backdrop-blur-[10px] md:p-[41px]"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="name"
                className="pl-1 text-[12px] font-bold uppercase tracking-[1.2px] text-[var(--acm-muted)]"
              >
                NAME
              </Label>
              <Input
                id="name"
                placeholder="John Doe"
                aria-invalid={!!errors.name}
                className="h-[57px] rounded-xl border-white/24 bg-white/5 px-[25px] text-[16px] text-white placeholder:text-[#6b7280] md:text-[16px]"
                {...register("name")}
              />
              {errors.name ? (
                <p className="text-xs text-red-400" role="alert">
                  {errors.name.message}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <Label
                htmlFor="email"
                className="pl-1 text-[12px] font-bold uppercase tracking-[1.2px] text-[var(--acm-muted)]"
              >
                EMAIL
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                aria-invalid={!!errors.email}
                className="h-[57px] rounded-xl border-white/24 bg-white/5 px-[25px] text-[16px] text-white placeholder:text-[#6b7280] md:text-[16px]"
                {...register("email")}
              />
              {errors.email ? (
                <p className="text-xs text-red-400" role="alert">
                  {errors.email.message}
                </p>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label
              htmlFor="message"
              className="pl-1 text-[12px] font-bold uppercase tracking-[1.2px] text-[var(--acm-muted)]"
            >
              MESSAGE
            </Label>
            <Textarea
              id="message"
              placeholder="Tell us what's on your mind..."
              aria-invalid={!!errors.message}
              className="min-h-[150px] rounded-xl border-white/24 bg-white/5 px-[25px] py-[17px] text-[16px] text-white placeholder:text-[#6b7280] md:text-[16px]"
              {...register("message")}
            />
            {errors.message ? (
              <p className="text-xs text-red-400" role="alert">
                {errors.message.message}
              </p>
            ) : null}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-[52px] w-fit gap-3 rounded-full bg-[#06a8ff] px-12 text-[14px] font-bold text-white shadow-[0_0_40px_rgba(6,168,255,0.45)] hover:bg-[#06a8ff]/90"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
            <span className="relative h-[18px] w-[21px] overflow-hidden">
              <Image
                src={homeAssets.iconSend}
                alt=""
                fill
                className="object-contain"
                sizes="21px"
              />
            </span>
          </Button>

          {isSubmitSuccessful ? (
            <p className="text-sm text-[#01ffea]" role="status">
              Thanks — your message has been received.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
