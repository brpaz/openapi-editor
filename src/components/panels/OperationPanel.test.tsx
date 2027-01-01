// @vitest-environment jsdom
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { useSpecStore } from "../../store/spec-store";
import OperationPanel from "./OperationPanel";

const YAML = `openapi: 3.1.0
info: {title: A, version: "1"}
paths:
  /users:
    get:
      parameters:
        - $ref: "#/components/parameters/Page"
        - name: q
          in: query
`;

describe("OperationPanel parameters", () => {
  afterEach(cleanup);

  it("shows a $ref parameter as a reference, and edits the inline one", async () => {
    await useSpecStore.getState().openFile("/a.yaml", YAML);
    render(<OperationPanel pathKey="/users" method="get" />);

    expect(screen.getByText("$ref: #/components/parameters/Page")).toBeDefined();
    const names = screen.getAllByPlaceholderText("paramName");
    expect(names).toHaveLength(1);

    fireEvent.change(names[0], { target: { value: "search" } });
    const yaml = useSpecStore.getState().getYamlString();
    expect(yaml).toContain("name: search");
    expect(yaml).toContain('- $ref: "#/components/parameters/Page"\n        - name');
  });
});
