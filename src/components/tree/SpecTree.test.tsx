// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, act } from "@testing-library/react";
import { useSpecStore } from "../../store/spec-store";
import SpecTree from "./SpecTree";
import ConfirmDialog from "../shared/ConfirmDialog";

// jsdom does not implement modal dialogs.
HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};

const YAML = `openapi: 3.1.0
info: {title: A, version: "1"}
paths:
  /users: {}
`;

const paths = () => Object.keys(useSpecStore.getState().spec?.paths ?? {});
const rightClick = (label: string) => fireEvent.contextMenu(screen.getByText(label));
const choose = (item: string) =>
  act(async () => {
    fireEvent.click(screen.getByRole("menuitem", { name: item }));
  });

describe("SpecTree context menu", () => {
  beforeEach(async () => {
    await useSpecStore.getState().openFile("/a.yaml", YAML);
    render(
      <>
        <SpecTree />
        <ConfirmDialog />
      </>,
    );
  });
  afterEach(cleanup);

  it.each([
    ["Cancel", ["/users"]],
    ["Delete", []],
  ])("asks in the app before deleting, and obeys %s", async (button, remaining) => {
    rightClick("/users");
    await choose("Delete");
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: button }));
    });
    expect(paths()).toEqual(remaining);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("adds a child to the clicked node", async () => {
    rightClick("Paths");
    await choose("Add path");
    expect(screen.getByText("Path (e.g. /users/{id}):")).toBeDefined();
  });

  it("closes on Escape", () => {
    rightClick("/users");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
  });
});

describe("SpecTree section headers", () => {
  afterEach(cleanup);

  it("toggles the section and selects it on click", async () => {
    await useSpecStore.getState().openFile("/a.yaml", YAML);
    render(<SpecTree />);

    fireEvent.click(screen.getByText("Paths"));
    expect(screen.queryByText("/users")).toBeNull();
    expect(useSpecStore.getState().selectedPath).toEqual(["paths"]);

    fireEvent.click(screen.getByText("Paths"));
    expect(screen.getByText("/users")).toBeDefined();
  });
});
