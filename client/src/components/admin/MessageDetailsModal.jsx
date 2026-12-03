import { useEffect } from "react";
import formatDateTime from "../../utils/formatDate";

const MessageDetailsModal = ({
  message,
  isLoading,
  isUpdating,
  onClose,
  onToggleRead,
  onDelete,
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const replyHref = `mailto:${encodeURI(message.email)}?subject=${encodeURIComponent(
    `Re: ${message.subject}`,
  )}&body=${encodeURIComponent(`Hi ${message.name},\n\n`)}`;

  const isBodyReady = !isLoading && typeof message.message === "string";

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="message-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto surface-bg border theme-border rounded-xl p-6"
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="min-w-0">
            <h2
              id="message-title"
              className="text-xl font-bold main-text break-words"
            >
              {message.subject}
            </h2>
            <p className="muted-text text-sm mt-1">
              {formatDateTime(message.createdAt)}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close message"
            className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-lg border theme-border main-text hover:border-purple-500 hover:text-purple-400 transition"
          >
            ✕
          </button>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="border theme-border rounded-lg p-4">
            <dt className="muted-text text-sm">From</dt>
            <dd className="main-text font-medium mt-1 break-words">
              {message.name}
            </dd>
          </div>

          <div className="border theme-border rounded-lg p-4">
            <dt className="muted-text text-sm">Email</dt>
            <dd className="main-text font-medium mt-1 break-words">
              {message.email}
            </dd>
          </div>
        </dl>

        <div className="border theme-border rounded-lg p-4 mb-6">
          {isBodyReady ? (
            <p className="main-text whitespace-pre-wrap break-words">
              {message.message}
            </p>
          ) : (
            <p className="muted-text">Loading message...</p>
          )}
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={replyHref}
            className="px-5 py-3 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-semibold transition"
          >
            Reply via Email
          </a>

          <button
            type="button"
            onClick={onToggleRead}
            disabled={isUpdating || !isBodyReady}
            className="px-5 py-3 rounded-lg border theme-border main-text hover:border-purple-500 disabled:opacity-60 disabled:cursor-not-allowed transition"
          >
            {message.isRead ? "Mark as Unread" : "Mark as Read"}
          </button>

          <button
            type="button"
            onClick={() => onDelete(message._id)}
            className="px-5 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessageDetailsModal;
