"use client";

import Link from "next/link";
import { Card, Col, Empty, Row } from "antd";
import { InviteCard } from "./InviteCard";
import { PageContainer } from "@/components/app/PageContainer";

type StudioGalleryProps = {
  slug: string;
  templates: { id: string; name: string; thumbnailUrl: string | null; category: string }[];
};

export function StudioGallery({ slug, templates }: StudioGalleryProps) {
  return (
    <PageContainer title="Invitation studio" subtitle="Choose a design, personalize it, and share with your guests.">
      {templates.length === 0 ? (
        <Card className="invitee-card-flat">
          <Empty description="Templates loading from seed data…">
            <Link href={`/w/${slug}/studio/heritage`}>Start with Heritage & Modernity</Link>
          </Empty>
        </Card>
      ) : (
        <Row gutter={[16, 16]}>
          {templates.map((t) => (
            <Col xs={24} sm={12} md={8} lg={6} key={t.id}>
              <Link href={`/w/${slug}/studio/${t.id}`}>
                <Card hoverable className="invitee-card-interactive" cover={<InviteCard title={t.name} body="Preview" compact />}>
                  <Card.Meta title={t.name} description={t.category} />
                </Card>
              </Link>
            </Col>
          ))}
        </Row>
      )}
    </PageContainer>
  );
}
