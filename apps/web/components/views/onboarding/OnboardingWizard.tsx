"use client";

import { useState } from "react";
import { Button, Card, DatePicker, Form, Input, Steps, Typography, message } from "antd";
import { useRouter } from "next/navigation";
import { onboardWeddingAction } from "@/lib/actions/onboarding";
import { colors } from "@/lib/theme/tokens";

const THEMES = [
  { id: "heritage", name: "Heritage & Modernity", color: "#800020" },
  { id: "blush", name: "Soft Blush", color: "#795555" },
  { id: "gold", name: "Subtle Gold", color: "#735c00" },
];

export function OnboardingWizard() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);

  async function finish() {
    const values = form.getFieldsValue(true);
    setSubmitting(true);
    try {
      const wedding = await onboardWeddingAction({
        partner1: values.partner1,
        partner2: values.partner2,
        date: values.date?.toDate?.() ?? values.date,
        themeId: values.themeId,
      });
      router.push(`/w/${wedding.slug}/dashboard`);
    } catch (err) {
      message.error(err instanceof Error ? err.message : "Could not save wedding");
      setSubmitting(false);
    }
  }

  return (
    <Card style={{ maxWidth: 640, margin: "0 auto", borderRadius: 12 }} className="invitee-card-flat">
      <Typography.Title level={2} className="invitee-page-title">
        Create your wedding
      </Typography.Title>
      <Steps
        current={step}
        style={{ marginBottom: 32 }}
        items={[{ title: "Couple" }, { title: "Events" }, { title: "Theme" }]}
      />

      <Form form={form} layout="vertical" initialValues={{ events: [{ name: "Wedding" }] }}>
        {step === 0 && (
          <>
            <Form.Item name="partner1" label="Partner 1" rules={[{ required: true }]}>
              <Input size="large" placeholder="Karan" />
            </Form.Item>
            <Form.Item name="partner2" label="Partner 2" rules={[{ required: true }]}>
              <Input size="large" placeholder="Ananya" />
            </Form.Item>
            <Form.Item name="date" label="Wedding date">
              <DatePicker size="large" style={{ width: "100%" }} />
            </Form.Item>
          </>
        )}

        {step === 1 && (
          <>
            <Typography.Paragraph type="secondary">
              Optional — default celebrations are created for you. Skip to pick a theme.
            </Typography.Paragraph>
            <Form.List name="events">
            {(fields, { add, remove }) => (
              <>
                {fields.map((field) => (
                  <Card key={field.key} size="small" style={{ marginBottom: 12 }}>
                    <Form.Item {...field} name={[field.name, "name"]} label="Event name" rules={[{ required: true }]}>
                      <Input placeholder="Sangeet, Reception…" />
                    </Form.Item>
                    <Form.Item {...field} name={[field.name, "venue"]} label="Venue">
                      <Input placeholder="Optional" />
                    </Form.Item>
                    <Button type="link" danger onClick={() => remove(field.name)}>
                      Remove
                    </Button>
                  </Card>
                ))}
                <Button type="dashed" onClick={() => add({ name: "" })} block>
                  Add event
                </Button>
              </>
            )}
          </Form.List>
            <Button type="link" onClick={() => setStep(2)} style={{ paddingLeft: 0 }}>
              Skip — use default events
            </Button>
          </>
        )}

        {step === 2 && (
          <Form.Item name="themeId" label="Invitation theme" initialValue="heritage">
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {THEMES.map((t) => (
                <Card
                  key={t.id}
                  hoverable
                  size="small"
                  onClick={() => form.setFieldValue("themeId", t.id)}
                  style={{
                    width: 160,
                    borderColor: form.getFieldValue("themeId") === t.id ? t.color : colors.borderLight,
                  }}
                >
                  <div style={{ height: 48, background: t.color, borderRadius: 8, marginBottom: 8 }} />
                  <Typography.Text>{t.name}</Typography.Text>
                </Card>
              ))}
            </div>
          </Form.Item>
        )}
      </Form>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
        <Button disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
          Back
        </Button>
        {step < 2 ? (
          <Button
            type="primary"
            onClick={async () => {
              const fields =
                step === 0
                  ? (["partner1", "partner2"] as const)
                  : step === 1
                    ? (["events"] as const)
                    : ([] as const);
              await form.validateFields(fields.length ? [...fields] : undefined);
              setStep((s) => s + 1);
            }}
          >
            Continue
          </Button>
        ) : (
          <>
            <Typography.Text type="secondary" style={{ display: "block", marginBottom: 16 }}>
              {/* ponytail: co-planner invite deferred — schema-ready via WeddingMember */}
              Planning with someone? You can invite a co-planner from Settings later.
            </Typography.Text>
            <Button type="primary" loading={submitting} onClick={finish}>
              Go to dashboard
            </Button>
          </>
        )}
      </div>
    </Card>
  );
}
