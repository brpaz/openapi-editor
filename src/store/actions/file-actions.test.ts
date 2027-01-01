import { describe, it, expect, beforeEach, vi } from "vitest";
import { open, save } from "@tauri-apps/plugin-dialog";
import { readTextFile, writeTextFile } from "@tauri-apps/plugin-fs";
import { readText } from "@tauri-apps/plugin-clipboard-manager";
import { useSpecStore } from "../spec-store";
import { useAppStore } from "../app-store";
import {
  openFileAction,
  saveFileAction,
  saveAsAction,
  newSpecAction,
  openDemoAction,
  pasteFromClipboardAction,
  undoAction,
  redoAction,
} from "./file-actions";

vi.mock("@tauri-apps/plugin-dialog", () => ({
  open: vi.fn(),
  save: vi.fn(),
}));
vi.mock("@tauri-apps/plugin-fs", () => ({
  readTextFile: vi.fn(),
  writeTextFile: vi.fn(),
  exists: vi.fn(async () => true),
  mkdir: vi.fn(),
}));
vi.mock("@tauri-apps/plugin-clipboard-manager", () => ({
  readText: vi.fn(),
  writeText: vi.fn(),
}));
vi.mock("@tauri-apps/api/path", () => ({
  appDataDir: vi.fn(async () => "/data"),
  join: vi.fn(async (...parts: string[]) => parts.join("/")),
}));

function yaml(title: string): string {
  return `openapi: 3.1.0\ninfo:\n  title: ${title}\n  version: "1"\npaths: {}\n`;
}

const state = () => useSpecStore.getState();
const title = () => state().spec?.info.title;
const edit = (value: string) => state().updateField(["info", "title"], value);

async function openAt(path: string, name: string): Promise<void> {
  vi.mocked(open).mockResolvedValueOnce(path);
  vi.mocked(readTextFile).mockResolvedValueOnce(yaml(name));
  await openFileAction();
}

describe("file actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // A cancelled open leaves its one-off results queued.
    vi.mocked(open).mockReset();
    vi.mocked(readTextFile).mockReset();
    state().reset();
    useSpecStore.temporal.getState().clear();
    useAppStore.getState().setError(null);
  });

  it("does not undo into a previously opened file", async () => {
    await openAt("/a.yaml", "A");
    await openAt("/b.yaml", "B");
    undoAction();
    expect(title()).toBe("B");
  });

  it("does not undo into the spec open before a new one", async () => {
    await openAt("/a.yaml", "A");
    await newSpecAction();
    undoAction();
    expect(title()).toBe("My API");
  });

  it("loads the demo as an untitled spec with no changes to lose", async () => {
    await openAt("/a.yaml", "A");
    await openDemoAction();
    undoAction();
    expect(title()).toBe("Pet Store API");
    expect(state().filePath).toBeNull();
    expect(state().isDirty).toBe(false);
  });

  it.each([
    [false, "edited"],
    [true, "B"],
  ])("replaces unsaved changes only when confirmed (%s)", async (answer, expected) => {
    await openAt("/a.yaml", "A");
    edit("edited");
    const opening = openAt("/b.yaml", "B");
    useAppStore.getState().answerConfirmation(answer);
    await opening;
    expect(title()).toBe(expected);
  });

  it("is dirty when undo or redo leaves content different from disk", async () => {
    await openAt("/a.yaml", "A");
    edit("edited");
    await saveFileAction();
    undoAction();
    expect(state().isDirty).toBe(true);
    redoAction();
    expect(state().isDirty).toBe(false);
  });

  it("stays dirty for edits made while a save is in flight", async () => {
    await openAt("/a.yaml", "A");
    edit("first");
    vi.mocked(writeTextFile).mockImplementationOnce(async () => edit("second"));
    await saveFileAction();
    expect(state().isDirty).toBe(true);
  });

  it("saves to the new path after Save As", async () => {
    await openAt("/a.yaml", "A");
    vi.mocked(save).mockResolvedValueOnce("/copy.yaml");
    await saveAsAction();
    edit("edited");
    vi.mocked(writeTextFile).mockClear();
    await saveFileAction();
    expect(writeTextFile).toHaveBeenCalledWith("/copy.yaml", expect.any(String));
  });

  it.each([
    ["Save", saveFileAction],
    ["Save As", saveAsAction],
  ])("reports a failed %s and stays dirty", async (_, action) => {
    await openAt("/a.yaml", "A");
    edit("edited");
    vi.mocked(save).mockResolvedValueOnce("/a.yaml");
    vi.mocked(writeTextFile).mockRejectedValueOnce("permission denied");
    await expect(action()).resolves.toBe(false);
    expect(useAppStore.getState().error).toContain("permission denied");
    expect(state().isDirty).toBe(true);
  });

  it("treats a pasted spec as unsaved", async () => {
    vi.mocked(readText).mockResolvedValueOnce(yaml("pasted"));
    await pasteFromClipboardAction();
    expect(state().isDirty).toBe(true);
    expect(state().filePath).toBeNull();
  });
});
