"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button, Tag } from "antd";
import type { TemplateDTO } from "@/lib/models/repositories/invitation-template.repository";
import type { InvitationDTO } from "@/lib/models/repositories/invitation.repository";
import { startInvitationDraft } from "@/lib/actions/invitations";

export default function TemplateGalleryView({
  slug,
  templates,
  invitations,
}: {
  slug: string;
  templates: TemplateDTO[];
  invitations: InvitationDTO[];
}) {
  const [startingId, setStartingId] = useState<string | null>(null);

  const start = async (templateId: string) => {
    setStartingId(templateId);
    try {
      await startInvitationDraft(slug, templateId);
    } finally {
      setStartingId(null);
    }
  };

  const templateName = (id: string) =>
    templates.find((t) => t.id === id)?.name ?? "Invitation";

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-primary mb-1">
        Choose Invitation Design
      </h1>
      <p className="text-charcoal-muted mb-8">
        Pick a template — you&apos;ll personalize every detail next.
      </p>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
        {templates.map((template) => (
          <div
            key={template.id}
            className="rounded-2xl border border-border-warm bg-white overflow-hidden flex flex-col"
          >
            <div className="relative aspect-[3/4] bg-blush-light">
              <Image
                src={template.previewUrl}
                alt={`${template.name} preview`}
                fill
                sizes="(max-width: 640px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="p-4 flex flex-col gap-2 flex-1">
              <p className="font-serif text-lg font-bold text-charcoal">
                {template.name}
              </p>
              <p className="text-sm text-charcoal-muted flex-1">
                {template.description}
              </p>
              <Button
                type="primary"
                loading={startingId === template.id}
                onClick={() => start(template.id)}
              >
                Use this template
              </Button>
            </div>
          </div>
        ))}
      </div>

      {invitations.length > 0 && (
        <section>
          <h2 className="font-serif text-2xl font-bold text-primary mb-4">
            Your invitations
          </h2>
          <ul className="flex flex-col gap-2">
            {invitations.map((invitation) => (
              <li
                key={invitation.id}
                className="flex items-center gap-4 rounded-xl border border-border-warm bg-white px-5 py-3"
              >
                <span className="flex-1 font-medium">
                  {invitation.content.partner1} &amp; {invitation.content.partner2} —{" "}
                  {templateName(invitation.templateId)}
                </span>
                <Tag color={invitation.status === "PUBLISHED" ? "green" : "default"}>
                  {invitation.status.toLowerCase()}
                </Tag>
                <Link href={`/w/${slug}/studio/${invitation.id}`}>
                  <Button>Edit</Button>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
