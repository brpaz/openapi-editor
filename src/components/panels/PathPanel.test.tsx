// @vitest-environment jsdom
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, act } from "@testing-library/react";
import { useSpecStore } from "../../store/spec-store";
import { PathsListPanel } from "./PathPanel";
import ConfirmDialog from "../shared/ConfirmDialog";

// jsdom does not implement modal dialogs.
HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};

const YAML = `openapi: 3.1.0
info: {title: A, version: "1"}
paths:
  /users:
    get: {responses: {}}
    post: {responses: {}}
`;

const paths = () => Object.keys(useSpecStore.getState().spec?.paths ?? {});
const click = (name: string) =>
  act(async () => {
    fireEvent.click(screen.getByRole("button", { name }));
  });

describe("PathsListPanel", () => {
  afterEach(cleanup);

  it("lists operations and asks before removing a path", async () => {
    await useSpecStore.getState().openFile("/a.yaml", YAML);
    render(
      <>
        <PathsListPanel />
        <ConfirmDialog />
      </>,
    );
    expect(screen.getByText("get")).toBeDefined();
    expect(screen.getByText("post")).toBeDefined();

    await click("Remove /users");
    await click("Cancel");
    expect(paths()).toEqual(["/users"]);

    await click("Remove /users");
    await click("Delete");
    expect(paths()).toEqual([]);
  });
});
