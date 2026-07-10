"use client";

import Link from "next/link";
import { Card, Col, Empty, Row, Typography } from "antd";
import { InviteCard } from "./InviteCard";

type StudioGalleryProps = {
  slug: string;
  templates: { id: string; name: string; thumbnailUrl: string | null; category: string }[];
};

export function StudioGallery({ slug, templates }: StudioGalleryProps) {
  return (
    <div>
      <Typography.Title level={3} style={{ fontFamily: '"Playfair Display", serif', marginBottom: 24 }}>
        Invitation studio
      </Typography.Title>
      {templates.length === 0 ? (
        <Card>
          <Empty description="Templates loading from seed data…">
            <Link href={`/w/${slug}/studio/heritage`}>
              <Typography.Link>Start with Heritage & Modernity</Typography.Link>
            </Link>
          </Empty>
        </Card>
      ) : (
        <Row gutter={[16, 16]}>
          {templates.map((t) => (
            <Col xs={24} sm={12} md={8} lg={6} key={t.id}>
              <Link href={`/w/${slug}/studio/${t.id}`}>
                <Card hoverable cover={<InviteCard title={t.name} body="Preview" compact />}>
                  <Card.Meta title={t.name} description={t.category} />
                </Card>
              </Link>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}
