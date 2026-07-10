"use client";

import { Alert, Button, Skeleton } from "antd";
import React, { Component, Suspense, useState } from "react";

type ErrorBoundaryProps = {
  children: React.ReactNode;
  onRetry: () => void;
};

type ErrorBoundaryState = { error: Error | null };

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <Alert
          type="error"
          showIcon
          message="Something went wrong"
          description={this.state.error.message}
          action={
            <Button
              size="small"
              onClick={() => {
                this.setState({ error: null });
                this.props.onRetry();
              }}
            >
              Retry
            </Button>
          }
        />
      );
    }
    return this.props.children;
  }
}

function DefaultSkeleton() {
  return (
    <div style={{ padding: 24 }}>
      <Skeleton active paragraph={{ rows: 6 }} />
    </div>
  );
}

type AsyncBoundaryProps = {
  children: React.ReactNode;
  fallback?: React.ReactNode;
};

export function AsyncBoundary({ children, fallback }: AsyncBoundaryProps) {
  const [retryKey, setRetryKey] = useState(0);

  return (
    <ErrorBoundary key={retryKey} onRetry={() => setRetryKey((k) => k + 1)}>
      <Suspense fallback={fallback ?? <DefaultSkeleton />}>{children}</Suspense>
    </ErrorBoundary>
  );
}
