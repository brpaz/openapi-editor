import { describe, it, expect } from "vitest";
import { useSpecStore } from "../spec-store";
import {
  addOperationAction,
  addOperationParameterAction,
  removeParameterAction,
} from "./tree-actions";

const YAML = `openapi: 3.1.0
info: {title: A, version: "1"}
paths:
  /users:
    get:
      parameters:
        - $ref: "#/components/parameters/Page"
        # keep me
        - name: q
          in: query
        - name: limit
          in: query
`;

const OPERATION = ["paths", "/users", "get"];
const yaml = () => useSpecStore.getState().getYamlString();

describe("operation parameters", () => {
  it("leaves the other parameters, including $refs and comments, untouched", async () => {
    await useSpecStore.getState().openFile("/a.yaml", YAML);
    removeParameterAction(OPERATION, 2);
    expect(yaml()).toContain('- $ref: "#/components/parameters/Page"');
    expect(yaml()).toContain("# keep me");
    expect(yaml()).not.toContain("limit");
  });

  it("drops the parameters key with the last parameter", async () => {
    await useSpecStore.getState().openFile("/a.yaml", YAML);
    removeParameterAction(OPERATION, 0);
    removeParameterAction(OPERATION, 0);
    removeParameterAction(OPERATION, 0);
    expect(yaml()).not.toContain("parameters:");
  });

  it("addOperationParameterAction creates the list on a new operation", async () => {
    await useSpecStore.getState().openFile("/a.yaml", YAML);
    addOperationAction("/users", "post");
    addOperationParameterAction(["paths", "/users", "post"], 0);
    const spec = useSpecStore.getState().spec as unknown as { paths: Record<string, { post: { parameters: unknown } }> };
    expect(Array.isArray(spec.paths["/users"].post.parameters)).toBe(true);
  });
});
