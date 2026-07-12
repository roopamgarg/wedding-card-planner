"use client";

import Link from "next/link";
import { Tag } from "antd";
import { Plus } from "lucide-react";
import type { WeddingDTO } from "@/lib/models/repositories/wedding.repository";

export default function WeddingCards({
  weddings,
  userId,
}: {
  weddings: WeddingDTO[];
  userId: string;
}) {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="font-serif text-3xl font-bold text-primary mb-1">My Weddings</h1>
      <p className="text-charcoal-muted mb-8">Pick a celebration to keep planning.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" data-testid="wedding-cards">
        {weddings.map((wedding) => (
          <Link
            key={wedding.id}
            href={`/w/${wedding.slug}/dashboard`}
            className="rounded-3xl border border-gold/40 bg-white/70 shadow-warm px-6 py-10 text-center hover:shadow-warm-lg hover:border-gold transition-all"
            data-testid={`wedding-card-${wedding.slug}`}
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal-muted">
              The wedding of
            </p>
            <p className="font-serif text-2xl font-bold text-primary mt-4">
              {wedding.partner1}
            </p>
            <p className="font-serif text-lg text-gold my-1">&amp;</p>
            <p className="font-serif text-2xl font-bold text-primary">
              {wedding.partner2}
            </p>
            <p className="text-sm text-charcoal-muted mt-5">
              {wedding.date
                ? new Date(wedding.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })
                : "Date to be determined"}
            </p>
            {wedding.ownerId !== userId && (
              <Tag className="!mt-3" color="gold">
                Co-planner
              </Tag>
            )}
          </Link>
        ))}

        <Link
          href="/onboarding"
          className="rounded-3xl border-2 border-dashed border-border-active bg-transparent px-6 py-10 flex flex-col items-center justify-center text-charcoal-muted hover:text-primary hover:border-primary transition-colors"
        >
          <Plus className="h-8 w-8 mb-2" aria-hidden />
          <span className="font-medium">Plan another wedding</span>
        </Link>
      </div>
    </div>
  );
}
