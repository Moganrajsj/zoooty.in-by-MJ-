"use client";

import React from "react";
import { MapPin, Phone, Clock, Star, ArrowUpRight, MessageCircle, ShieldCheck, Scissors, Sparkles } from "lucide-react";
import { BRAND } from "@/data/zoooty";
import { useStore } from "@/context/StoreContext";

export default function OurCraftSection() {
  const { openStoreModal } = useStore();

  return (
    <section
      id="our-craft"
      className="relative w-full border-t border-[#d6d1cb]/60 bg-[#faf9f7] py-20 sm:py-24 px-5 sm:px-10 md:px-14"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Section Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#5c5654] uppercase">
              <span className="inline-block h-[1px] w-7 bg-[#a92227]" />
              <span>OUR CRAFT & SALEM ATELIER</span>
            </div>
            <h2 className="text-[clamp(2.1rem,4.4vw,3.4rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#161412]">
              Measured once.{" "}
              <span className="text-gradient-brand">Tailored to you.</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 rounded-full border border-[#d6d1cb] bg-white px-5 py-2.5 shadow-sm self-start md:self-auto">
            <div className="flex items-center gap-0.5 text-[#a92227]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5" fill="currentColor" />
              ))}
            </div>
            <span className="text-[13px] font-bold text-[#161412]">{BRAND.rating} / 5</span>
            <span className="text-[12px] text-[#5c5654]">· {BRAND.reviewCount} reviews in Salem</span>
          </div>
        </div>

        {/* 4-Step Bespoke Process */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BRAND.processSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#d6d1cb]/80 bg-white p-7 shadow-[0_8px_28px_rgba(35,30,29,0.04)] transition hover:border-[#a92227]/60"
            >
              <span className="font-display-condensed text-[2.2rem] font-bold leading-none text-[#a92227]">
                {item.step}
              </span>
              <h3 className="mt-3 text-[17px] font-bold text-[#161412]">{item.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#5c5654]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Split: Bespoke Services + Salem Showroom Card */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1.25fr_1fr]">
          {/* Services list */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#d6d1cb]/80 bg-white p-7 sm:p-9 shadow-[0_10px_34px_rgba(35,30,29,0.04)]">
            <div>
              <h3 className="text-[20px] font-bold text-[#161412]">
                Tailoring Services
              </h3>
              <p className="mt-1 text-[13.5px] text-[#5c5654]">
                Every garment is cut from individual paper patterns with in-store suiting & shirting fabrics.
              </p>
              <div className="mt-6 divide-y divide-[#d6d1cb]/60">
                {BRAND.services.map((srv) => (
                  <div
                    key={srv.title}
                    className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-[15px] font-semibold text-[#161412]">
                        {srv.title}
                      </p>
                      <p className="text-[13px] text-[#5c5654]">{srv.description}</p>
                    </div>
                    <span className="shrink-0 self-start rounded-full bg-[#fdf2f2] px-3.5 py-1 text-[12px] font-bold text-[#a92227] sm:self-auto">
                      {srv.startingFrom}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-[#d6d1cb]/70 bg-[#f4f2ef] px-4 py-3 text-[12.5px] font-medium text-[#231e1d]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#a92227]" />
              <span>Zoooty Fit Guarantee — complimentary trial refinements until the shoulder and drape sit sharp.</span>
            </div>
          </div>

          {/* Showroom Card */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#181514] p-7 sm:p-9 text-white shadow-[0_20px_50px_rgba(24,21,20,0.28)] border border-white/12">
            <div>
              <p className="text-[10.5px] font-bold tracking-[0.22em] text-[#e0343a] uppercase">
                Visit the Showroom
              </p>
              <h3 className="mt-2 font-wordmark text-[32px] font-semibold tracking-[0.06em]">
                Zoooty · Salem
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/75">
                Walk in for complimentary posture assessment, fabric browsing, and wedding groom styling consultations.
              </p>

              <div className="mt-7 space-y-4 text-[13.5px] text-white/90">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e0343a]" />
                  <div>
                    <p className="font-medium">{BRAND.primaryAddress}</p>
                    <p className="text-white/70 text-[12.5px]">
                      {BRAND.landmark} · {BRAND.cityStatePin}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#e0343a]" />
                  <span>{BRAND.hours}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#e0343a]" />
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {BRAND.phones.map((ph) => (
                      <a
                        key={ph}
                        href={`tel:${ph.replace(/\s+/g, "")}`}
                        className="hover:text-[#e0343a] transition"
                      >
                        {ph}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openStoreModal("In-store fitting consultation")}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#a92227] px-5 py-3 text-[13px] font-bold text-white shadow-[0_12px_28px_rgba(169,34,39,0.32)] transition hover:bg-[#c4282e]"
              >
                <span>Book a Fitting</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent("Hello Zoooty! I would like to enquire about custom menswear tailoring in Salem.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-[#231e1d] px-5 py-3 text-[13px] font-semibold text-white transition hover:border-white/35 hover:bg-white/15"
              >
                <MessageCircle className="h-4 w-4 text-[#e0343a]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Brand Promises */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BRAND.testimonials.map((t, idx) => {
            const Icon = idx === 0 ? Scissors : idx === 1 ? ShieldCheck : Sparkles;
            return (
              <figure
                key={t.name}
                className="rounded-2xl border border-[#d6d1cb]/80 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#fdf2f2] text-[#a92227]">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <blockquote className="text-[14px] leading-relaxed text-[#231e1d]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-[12px] font-semibold text-[#a92227]">
                  {t.name}{" "}
                  <span className="font-normal text-[#5c5654]">· {t.role}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
