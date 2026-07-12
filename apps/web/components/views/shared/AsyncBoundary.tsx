"use client";

import { Alert, Button, Empty, Skeleton } from "antd";

type AsyncBoundaryProps = {
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  /** When true and not loading/error, renders the empty state instead of children. */
  empty?: boolean;
  emptyText?: string;
  emptyAction?: React.ReactNode;
  children: React.ReactNode;
};

// INV-052: the one shared async-state wrapper for every data screen.
export default function AsyncBoundary({
  loading = false,
  error = null,
  onRetry,
  empty = false,
  emptyText = "Nothing here yet",
  emptyAction,
  children,
}: AsyncBoundaryProps) {
  if (loading) {
    return (
      <div data-testid="async-loading">
        <Skeleton active paragraph={{ rows: 4 }} />
      </div>
    );
  }
  if (error) {
    return (
      <Alert
        type="error"
        message="Something went wrong"
        description={error}
        action={
          onRetry ? (
            <Button size="small" onClick={onRetry}>
              Retry
            </Button>
          ) : undefined
        }
        showIcon
      />
    );
  }
  if (empty) {
    return (
      <Empty description={emptyText} data-testid="async-empty">
        {emptyAction}
      </Empty>
    );
  }
  return <>{children}</>;
}
