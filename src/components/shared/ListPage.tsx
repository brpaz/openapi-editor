import { confirmDeleteAction } from "../../store/actions/tree-actions";
import { useSpecStore } from "../../store/spec-store";

export interface ListPageItem {
  path: string[];
  label: string;
  detail?: React.ReactNode;
}

interface ListPageProps {
  title: string;
  items: ListPageItem[];
  addLabel: string;
  emptyLabel: string;
  onAdd: () => void;
  monospace?: boolean;
}

export default function ListPage({
  title,
  items,
  addLabel,
  emptyLabel,
  onAdd,
  monospace,
}: ListPageProps) {
  const setSelectedPath = useSpecStore((s) => s.setSelectedPath);

  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-3xl">
        <div className="mb-4 flex items-center gap-2">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            {title}
          </h2>
          <span className="rounded-full bg-gray-200 px-2 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400">
            {items.length}
          </span>
          <button
            type="button"
            onClick={onAdd}
            className="ml-auto rounded bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
          >
            + {addLabel}
          </button>
        </div>

        {items.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-400 dark:text-gray-500">
            {emptyLabel}
          </p>
        ) : (
          <ul className="divide-y divide-gray-200 rounded-lg border border-gray-200 dark:divide-gray-700 dark:border-gray-700">
            {items.map((item) => (
              <li
                key={item.path.join("/")}
                className="flex items-center gap-2 pr-2 hover:bg-gray-50 dark:hover:bg-gray-800/60"
              >
                <button
                  type="button"
                  onClick={() => setSelectedPath(item.path)}
                  className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3 text-left text-sm"
                >
                  <span className={`truncate text-gray-900 dark:text-gray-100 ${monospace ? "font-mono" : ""}`}>
                    {item.label}
                  </span>
                  {item.detail && (
                    <span className="ml-auto flex min-w-0 shrink items-center gap-1 truncate text-xs text-gray-500 dark:text-gray-400">
                      {item.detail}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => void confirmDeleteAction(item.path, item.label)}
                  aria-label={`Remove ${item.label}`}
                  title="Remove"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded text-base text-gray-400 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900 dark:hover:text-red-400"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
