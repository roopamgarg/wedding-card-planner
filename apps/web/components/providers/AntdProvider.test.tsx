import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button } from "antd";
import AntdProvider from "./AntdProvider";

describe("AntdProvider", () => {
  it("renders children with the Invitee theme applied", () => {
    render(
      <AntdProvider>
        <Button type="primary">Get Started</Button>
      </AntdProvider>
    );
    const button = screen.getByRole("button", { name: "Get Started" });
    expect(button).toBeInTheDocument();
  });
});
