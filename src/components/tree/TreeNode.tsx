import { useState, useCallback } from "react";
import type { TreeNode as TreeNodeType } from "../../types/tree";
import {
  ADD_LABELS,
  DELETABLE_TYPES,
  METHOD_COLORS,
} from "../../types/tree";

interface TreeNodeProps {
  node: TreeNodeType;
  selectedPath: string[] | null;
  onSelect: (path: string[]) => void;
  onAdd?: (node: TreeNodeType) => void;
  onDelete?: (node: TreeNodeType) => void;
  onContextMenu?: (node: TreeNodeType, e: React.MouseEvent) => void;
  depth?: number;
  searchQuery?: string;
}

function pathsEqual(a: string[] | null, b: string[]): boolean {
  if (!a) return false;
  if (a.length !== b.length) return false;
  return a.every((seg, i) => seg === b[i]);
}

function HighlightedLabel({
  text,
  query,
}: {
  text: string;
  query?: string;
}) {
  if (!query || query.length === 0) {
    return <>{text}</>;
  }

  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  const index = lowerText.indexOf(lowerQuery);

  if (index === -1) {
    return <>{text}</>;
  }

  return (
    <>
      {text.slice(0, index)}
      <span className="bg-yellow-200 dark:bg-yellow-700">
        {text.slice(index, index + query.length)}
      </span>
      {text.slice(index + query.length)}
    </>
  );
}

export default function TreeNodeComponent({
  node,
  selectedPath,
  onSelect,
  onAdd,
  onDelete,
  onContextMenu,
  depth = 0,
  searchQuery,
}: TreeNodeProps) {
  const [expanded, setExpanded] = useState(depth < 1);
  const [hovered, setHovered] = useState(false);
  const hasChildren = node.children.length > 0;
  const isSelected = pathsEqual(selectedPath, node.path);
  const canAdd = node.type in ADD_LABELS;
  const canDelete = DELETABLE_TYPES.has(node.type);
  const handleToggle = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (hasChildren) {
        setExpanded((prev) => !prev);
      }
    },
    [hasChildren],
  );

  const handleSelect = useCallback(() => {
    onSelect(node.path);
    if (depth === 0 && hasChildren) {
      setExpanded((prev) => !prev);
    }
  }, [onSelect, node.path, depth, hasChildren]);

  const handleAdd = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onAdd?.(node);
    },
    [onAdd, node],
  );

  const handleDelete = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onDelete?.(node);
    },
    [onDelete, node],
  );

  const methodColor = node.method ? METHOD_COLORS[node.method] : "";
  const isSection = depth === 0;
  const showCount = isSection && hasChildren;

  return (
    <div className={isSection ? "mt-2 first:mt-0" : ""}>
      <button
        type="button"
        onClick={handleSelect}
        onContextMenu={(e) => onContextMenu?.(node, e)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        title={node.method ? node.summary : node.label}
        className={`flex h-8 w-full items-center gap-1.5 rounded-md px-1.5 text-left text-sm transition-colors ${
          isSelected
            ? "bg-blue-100 text-blue-900 dark:bg-blue-900 dark:text-blue-100"
            : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
        } ${isSection ? "font-semibold text-gray-900 dark:text-gray-100" : ""}`}
      >
        {hasChildren ? (
          <span
            onClick={handleToggle}
            className="flex h-6 w-5 shrink-0 items-center justify-center text-sm text-gray-400"
            role="button"
            tabIndex={-1}
          >
            {expanded ? "▾" : "▸"}
          </span>
        ) : (
          <span className="w-5 shrink-0" />
        )}

        {node.method ? (
          <>
            <span className={`w-14 shrink-0 font-mono text-xs font-bold uppercase ${methodColor}`}>
              <HighlightedLabel text={node.method.toUpperCase()} query={searchQuery} />
            </span>
            <span className="truncate text-gray-500 dark:text-gray-400">
              {node.summary}
            </span>
          </>
        ) : (
          <span className="truncate">
            <HighlightedLabel text={node.label} query={searchQuery} />
          </span>
        )}

        <span className="ml-auto flex shrink-0 items-center gap-1">
          {node.hasErrors && (
            <span className="text-xs text-red-500">●</span>
          )}
          {hovered && canAdd && onAdd && (
            <span
              onClick={handleAdd}
              role="button"
              tabIndex={-1}
              className="flex h-6 w-6 items-center justify-center rounded text-base text-gray-400 hover:bg-gray-200 hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-gray-200"
              title="Add"
            >
              +
            </span>
          )}
          {hovered && canDelete && onDelete && (
            <span
              onClick={handleDelete}
              role="button"
              tabIndex={-1}
              className="flex h-6 w-6 items-center justify-center rounded text-base text-gray-400 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900 dark:hover:text-red-400"
              title="Delete"
            >
              ×
            </span>
          )}
          {showCount && (
            <span className="min-w-6 rounded-full bg-gray-200 px-1.5 text-center text-xs font-normal text-gray-600 dark:bg-gray-800 dark:text-gray-400">
              {node.children.length}
            </span>
          )}
        </span>
      </button>

      {hasChildren && expanded && (
        <div className="ml-4 border-l border-gray-200 pl-1.5 dark:border-gray-700">
          {node.children.map((child) => (
            <TreeNodeComponent
              key={child.path.join("/")}
              node={child}
              selectedPath={selectedPath}
              onSelect={onSelect}
              onAdd={onAdd}
              onDelete={onDelete}
              onContextMenu={onContextMenu}
              depth={depth + 1}
              searchQuery={searchQuery}
            />
          ))}
        </div>
      )}
    </div>
  );
}
