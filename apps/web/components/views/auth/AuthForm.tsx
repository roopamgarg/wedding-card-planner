"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button, Form, Input, Typography, message } from "antd";
import { signInAction, signUpAction } from "@/lib/actions/auth";

type AuthFormProps = {
  mode: "login" | "signup";
};

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") ?? "/onboarding";
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);
  const isSignup = mode === "signup";

  async function onFinish(values: { name?: string; email: string; password: string }) {
    setSubmitting(true);
    try {
      if (isSignup) {
        await signUpAction(values.name ?? "User", values.email, values.password);
        message.success("Account created");
      } else {
        await signInAction(values.email, values.password);
        message.success("Welcome back");
      }
      router.push(redirect);
    } catch (err) {
      message.error(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div style={{ maxWidth: 400, width: "100%" }}>
      <Typography.Title level={2} style={{ fontFamily: '"Playfair Display", serif', marginBottom: 8 }}>
        {isSignup ? "Create your account" : "Welcome back"}
      </Typography.Title>
      <Typography.Paragraph type="secondary" style={{ marginBottom: 32 }}>
        {isSignup
          ? "Start planning your wedding invitations in one place."
          : "Sign in to manage your wedding invitations."}
      </Typography.Paragraph>

      <Form form={form} layout="vertical" onFinish={onFinish} requiredMark={false}>
        {isSignup && (
          <Form.Item name="name" label="Your name" rules={[{ required: true, message: "Name is required" }]}>
            <Input size="large" placeholder="Priya Sharma" />
          </Form.Item>
        )}
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: "Email is required" },
            { type: "email", message: "Enter a valid email" },
          ]}
        >
          <Input size="large" placeholder="you@example.com" autoComplete="email" />
        </Form.Item>
        <Form.Item
          name="password"
          label="Password"
          rules={[
            { required: true, message: "Password is required" },
            { min: 8, message: "At least 8 characters" },
          ]}
        >
          <Input.Password size="large" autoComplete={isSignup ? "new-password" : "current-password"} />
        </Form.Item>
        <Form.Item style={{ marginBottom: 16 }}>
          <Button type="primary" htmlType="submit" size="large" block loading={submitting}>
            {isSignup ? "Get started" : "Log in"}
          </Button>
        </Form.Item>
      </Form>

      <Typography.Text type="secondary">
        {isSignup ? "Already have an account?" : "New to Invitee?"}{" "}
        <Link href={isSignup ? "/login" : "/signup"}>{isSignup ? "Log in" : "Sign up"}</Link>
      </Typography.Text>
    </div>
  );
}
