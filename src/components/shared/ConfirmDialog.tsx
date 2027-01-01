import { useEffect, useRef } from "react";
import { useAppStore } from "../../store/app-store";

export default function ConfirmDialog() {
  const request = useAppStore((s) => s.confirmation);
  const answer = useAppStore((s) => s.answerConfirmation);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (request && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [request]);

  if (!request) return null;

  return (
    <dialog
      ref={dialogRef}
      // Escape
      onCancel={() => answer(false)}
      aria-labelledby="confirm-title"
      className="m-auto w-full max-w-sm rounded-lg border border-gray-200 bg-white p-5 text-sm text-gray-900 shadow-xl backdrop:bg-black/40 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
    >
      <h2 id="confirm-title" className="text-base font-semibold">
        {request.title}
      </h2>
      <p className="mt-2 break-words text-gray-600 dark:text-gray-400">
        {request.message}
      </p>
      <div className="mt-4 flex justify-end gap-2">
        {/* First, so that it has focus and Enter does not destroy anything. */}
        <button
          type="button"
          onClick={() => answer(false)}
          className="rounded px-3 py-1.5 text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => answer(true)}
          className="rounded bg-red-600 px-3 py-1.5 text-white hover:bg-red-700"
        >
          {request.confirmLabel}
        </button>
      </div>
    </dialog>
  );
}
