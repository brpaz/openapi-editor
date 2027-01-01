import { useEffect, useRef } from "react";
import { openUrl } from "@tauri-apps/plugin-opener";

const REPOSITORY_URL = "https://github.com/brpaz/openapi-editor";

const LINKS = [
  { label: "Repository", url: REPOSITORY_URL },
  { label: "Issues", url: `${REPOSITORY_URL}/issues` },
];

export default function AboutDialog({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="about-title"
      className="m-auto w-full max-w-sm rounded-lg border border-gray-200 bg-white p-5 text-sm text-gray-900 shadow-xl backdrop:bg-black/40 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
    >
      <h2 id="about-title" className="text-base font-semibold">
        OpenAPI Editor
      </h2>
      <p className="mt-1 select-text text-gray-600 dark:text-gray-400">
        Version {__APP_VERSION__} ({__APP_COMMIT__})
      </p>
      <ul className="mt-3 space-y-1">
        {LINKS.map((link) => (
          <li key={link.url}>
            <a
              href={link.url}
              // Following the link inside the webview would replace the editor.
              onClick={(e) => {
                e.preventDefault();
                openUrl(link.url).catch(() => {});
              }}
              className="text-blue-600 hover:underline dark:text-blue-400"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <form method="dialog" className="mt-4 flex justify-end">
        <button className="rounded bg-blue-600 px-3 py-1.5 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600">
          Close
        </button>
      </form>
    </dialog>
  );
}
