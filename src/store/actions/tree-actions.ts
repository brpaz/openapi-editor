import { isSeq } from "yaml";
import { useAppStore } from "../app-store";
import { useSpecStore } from "../spec-store";
import type { HttpMethod } from "../../types/tree";

export function addPathAction(pathString: string): void {
  const store = useSpecStore.getState();
  if (!store.spec) return;

  const cleanPath = pathString.startsWith("/") ? pathString : `/${pathString}`;
  store.addElement(["paths"], cleanPath, {});
  store.setSelectedPath(["paths", cleanPath]);
}

export function addOperationAction(
  pathString: string,
  method: HttpMethod,
): void {
  const store = useSpecStore.getState();
  if (!store.spec) return;

  store.addElement(["paths", pathString], method, {
    summary: "",
    responses: {},
  });
  store.setSelectedPath(["paths", pathString, method]);
}

export function addSchemaAction(name: string): void {
  const store = useSpecStore.getState();
  if (!store.spec) return;

  ensureComponents();
  store.addElement(["components", "schemas"], name, { type: "object" });
  store.setSelectedPath(["components", "schemas", name]);
}

export function addResponseAction(name: string): void {
  const store = useSpecStore.getState();
  if (!store.spec) return;

  ensureComponents();
  store.addElement(["components", "responses"], name, { description: "" });
  store.setSelectedPath(["components", "responses", name]);
}

export function addParameterAction(name: string): void {
  const store = useSpecStore.getState();
  if (!store.spec) return;

  ensureComponents();
  store.addElement(["components", "parameters"], name, {
    name,
    in: "query",
  });
  store.setSelectedPath(["components", "parameters", name]);
}

export function addRequestBodyAction(name: string): void {
  const store = useSpecStore.getState();
  if (!store.spec) return;

  ensureComponents();
  store.addElement(["components", "requestBodies"], name, {
    content: {},
  });
  store.setSelectedPath(["components", "requestBodies", name]);
}

export function addServerAction(): void {
  const store = useSpecStore.getState();
  if (!store.spec) return;

  const servers = Array.isArray(store.spec.servers) ? store.spec.servers : [];
  const newServer = { url: "https://api.example.com" };
  const index = servers.length;
  store.updateField(["servers"], [...servers, newServer]);
  store.setSelectedPath(["servers", index.toString()]);
}

export function addTagAction(name: string): void {
  const store = useSpecStore.getState();
  if (!store.spec) return;

  const tags = Array.isArray(store.spec.tags) ? store.spec.tags : [];
  const index = tags.length;
  store.updateField(["tags"], [...tags, { name }]);
  store.setSelectedPath(["tags", index.toString()]);
}

export function addOperationParameterAction(
  operationPath: string[],
  index: number,
): void {
  const store = useSpecStore.getState();
  const parameter = { name: "", in: "query" };
  // A missing list has to be created as an array: setting index "0" would create a map.
  if (index === 0) {
    store.updateField([...operationPath, "parameters"], [parameter]);
  } else {
    store.updateField([...operationPath, "parameters", index.toString()], parameter);
  }
}

export function removeParameterAction(
  operationPath: string[],
  index: number,
): void {
  const store = useSpecStore.getState();
  const listPath = [...operationPath, "parameters"];
  const list = store.yamlDocument?.getIn(listPath);
  if (!isSeq(list)) return;

  // Delete in place: rewriting the list would drop $refs' comments and formatting.
  store.removeElement(
    list.items.length === 1 ? listPath : [...listPath, index.toString()],
  );
}

export function deleteNodeAction(path: string[]): void {
  const store = useSpecStore.getState();
  if (!store.spec) return;

  store.removeElement(path);

  const { selectedPath } = store;
  if (
    selectedPath &&
    selectedPath.length >= path.length &&
    path.every((seg, i) => selectedPath[i] === seg)
  ) {
    store.setSelectedPath(null);
  }
}

export async function confirmDeleteAction(
  path: string[],
  label: string,
): Promise<void> {
  const confirmed = await useAppStore.getState().confirm({
    title: "Delete",
    message: `Delete "${label}"?`,
    confirmLabel: "Delete",
  });
  if (confirmed) deleteNodeAction(path);
}

function ensureComponents(): void {
  const store = useSpecStore.getState();
  if (!store.spec) return;

  if (!store.spec.components) {
    store.updateField(["components"], {});
  }
}
