"use client";

import Link from "next/link";
import { Button, Card, Empty, Statistic, Timeline } from "antd";
import type { DashboardOverview } from "@/lib/controllers/dashboard.controller";
import SetupProgress from "@/components/app/SetupProgress";
import TodoList from "./TodoList";

function daysUntil(date: Date): number {
  return Math.max(0, Math.ceil((new Date(date).getTime() - Date.now()) / 86_400_000));
}

export default function DashboardView({
  slug,
  overview,
}: {
  slug: string;
  overview: DashboardOverview;
}) {
  const isEmpty =
    !overview.setup.hasGuests &&
    !overview.setup.hasInvitation &&
    overview.activities.length <= 1;

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-serif text-3xl font-bold text-primary">
          {overview.partner1} &amp; {overview.partner2}
        </h1>
        {overview.date && (
          <p className="text-charcoal-muted" data-testid="countdown">
            <span className="font-semibold text-gold">
              {daysUntil(overview.date)} days to go
            </span>{" "}
            —{" "}
            {new Date(overview.date).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        )}
      </div>

      <SetupProgress slug={slug} setup={overview.setup} />

      {isEmpty ? (
        <div className="rounded-2xl border border-border-warm bg-white p-10">
          <Empty
            description={
              <div>
                <p className="font-serif text-xl font-bold text-charcoal mb-1">
                  Let&apos;s plan your celebration
                </p>
                <p className="text-charcoal-muted">
                  Start by adding the people you can&apos;t celebrate without.
                </p>
              </div>
            }
          >
            <Link href={`/w/${slug}/guests`}>
              <Button type="primary" size="large">
                Add your first guests
              </Button>
            </Link>
          </Empty>
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6" data-testid="stats">
            <Card size="small">
              <Statistic title="Guests" value={overview.stats.guests} />
            </Card>
            <Card size="small">
              <Statistic title="Confirmed headcount" value={overview.stats.confirmedHeadcount} />
            </Card>
            <Card size="small">
              <Statistic title="Invites sent" value={overview.stats.sent} />
            </Card>
            <Card size="small">
              <Statistic title="Opened" value={overview.stats.opened} />
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <TodoList slug={slug} initialTodos={overview.todos} />

            <div className="rounded-2xl border border-border-warm bg-white p-5">
              <h2 className="font-serif text-xl font-bold text-primary mb-4">
                Recent activity
              </h2>
              {overview.activities.length === 0 ? (
                <p className="text-charcoal-muted text-sm">No activity yet.</p>
              ) : (
                <Timeline
                  items={overview.activities.map((a) => ({
                    children: (
                      <div>
                        <p>{a.message}</p>
                        <p className="text-xs text-charcoal-muted">
                          {new Date(a.createdAt).toLocaleString()}
                        </p>
                      </div>
                    ),
                  }))}
                />
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
