import { useCallback, useEffect, useRef, useState } from "react";
import messageService from "../../services/messageService";
import useAuth from "../../hooks/useAuth";
import formatDateTime from "../../utils/formatDate";
import DeleteModal from "../../components/admin/DeleteModal";
import MessageDetailsModal from "../../components/admin/MessageDetailsModal";

const PAGE_SIZE = 20;

const FILTERS = [
  { label: "All", value: "all" },
  { label: "Read", value: "read" },
  { label: "Unread", value: "unread" },
];

const emptyCounts = { total: 0, read: 0, unread: 0 };
const emptyPagination = { page: 1, totalPages: 1, total: 0 };

const Messages = () => {
  const { logout } = useAuth();

  const [messages, setMessages] = useState([]);
  const [counts, setCounts] = useState(emptyCounts);
  const [pagination, setPagination] = useState(emptyPagination);

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);

  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [selected, setSelected] = useState(null);
  const [isDetailLoading, setIsDetailLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // পুরনো, দেরিতে আসা উত্তর যাতে নতুন উত্তরের ওপর না বসে
  const requestIdRef = useRef(0);

  // 401 মানে session শেষ: logout করলে ProtectedRoute নিজে login পাতায় পাঠায়
  const handleError = useCallback(
    async (error) => {
      if (error.status === 401) {
        await logout();
        return;
      }

      setErrorMessage(error.message);
    },
    [logout],
  );

  const loadMessages = useCallback(async () => {
    requestIdRef.current += 1;

    const requestId = requestIdRef.current;

    setIsLoading(true);

    try {
      const data = await messageService().getMessages({
        search,
        status,
        page,
        limit: PAGE_SIZE,
      });

      if (requestId !== requestIdRef.current) return;

      setMessages(data?.messages ?? []);
      setCounts(data?.counts ?? emptyCounts);
      setPagination(data?.pagination ?? emptyPagination);
      setErrorMessage("");
    } catch (error) {
      if (requestId !== requestIdRef.current) return;

      await handleError(error);
    } finally {
      if (requestId === requestIdRef.current) setIsLoading(false);
    }
  }, [search, status, page, handleError]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  // টাইপ থামার ৪০০ms পরে search চলে, প্রতি অক্ষরে নয়
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput]);

  const changeStatus = (value) => {
    setStatus(value);
    setPage(1);
  };

  const closeDetails = useCallback(() => setSelected(null), []);

  const openMessage = async (summary) => {
    setSuccessMessage("");
    setSelected(summary);
    setIsDetailLoading(true);

    let full = null;

    try {
      full = await messageService().getMessage(summary._id);
    } catch (error) {
      setSelected(null);
      setIsDetailLoading(false);
      await handleError(error);
      return;
    }

    setSelected(full);
    setIsDetailLoading(false);

    // খুললেই "পড়া" হয়ে যায়
    if (full && !full.isRead) {
      try {
        const updated = await messageService().setReadStatus(full._id, true);

        setSelected((current) =>
          current && current._id === full._id
            ? (updated ?? { ...full, isRead: true })
            : current,
        );
        loadMessages();
      } catch (error) {
        await handleError(error);
      }
    }
  };

  const toggleRead = async () => {
    if (!selected) return;

    setIsUpdating(true);

    try {
      const updated = await messageService().setReadStatus(
        selected._id,
        !selected.isRead,
      );

      setSelected((current) => ({
        ...current,
        ...(updated ?? { isRead: !current.isRead }),
      }));
      loadMessages();
    } catch (error) {
      await handleError(error);
    } finally {
      setIsUpdating(false);
    }
  };

  const confirmDelete = async () => {
    const id = deleteId;

    setDeleteId(null);

    try {
      await messageService().deleteMessage(id);

      if (selected && selected._id === id) setSelected(null);

      setErrorMessage("");
      setSuccessMessage("Message deleted.");

      // শেষ পাতার একমাত্র message মুছলে আগের পাতায় ফিরি
      if (messages.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        loadMessages();
      }
    } catch (error) {
      setSuccessMessage("");
      await handleError(error);
    }
  };

  const hasMessages = messages.length > 0;

  return (
    <section className="page-bg min-h-screen p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold main-text">Messages</h1>

          <p className="muted-text mt-2">
            Messages sent from your Contact page.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="surface-bg border theme-border rounded-xl p-5">
            <p className="muted-text text-sm">Total</p>
            <p className="text-3xl font-bold main-text mt-1">{counts.total}</p>
          </div>

          <div className="surface-bg border theme-border rounded-xl p-5">
            <p className="muted-text text-sm">Read</p>
            <p className="text-3xl font-bold main-text mt-1">{counts.read}</p>
          </div>

          <div className="surface-bg border border-purple-500/60 rounded-xl p-5">
            <p className="muted-text text-sm">Unread</p>
            <p className="text-3xl font-bold text-purple-400 mt-1">
              {counts.unread}
            </p>
          </div>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-400"
          >
            <p>{errorMessage}</p>

            <button
              type="button"
              onClick={loadMessages}
              className="px-4 py-2 rounded-lg border border-red-500/60 hover:bg-red-600 hover:text-white transition"
            >
              Try again
            </button>
          </div>
        )}

        {successMessage && (
          <p
            role="status"
            className="mb-6 rounded-lg border border-green-500/40 bg-green-500/10 p-4 text-green-400"
          >
            {successMessage}
          </p>
        )}

        <div className="surface-bg border theme-border rounded-xl p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => changeStatus(filter.value)}
                  aria-pressed={status === filter.value}
                  className={`px-4 py-2 rounded-lg border transition ${
                    status === filter.value
                      ? "bg-purple-600 border-purple-600 text-white"
                      : "theme-border main-text hover:border-purple-500"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by name, email or subject"
              aria-label="Search messages"
              maxLength={100}
              className="theme-input w-full md:max-w-sm rounded-lg px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
            />
          </div>

          {isLoading && !hasMessages && (
            <p className="muted-text text-center py-10">Loading messages...</p>
          )}

          {!isLoading && !hasMessages && !errorMessage && (
            <p className="muted-text text-center py-10">
              {counts.total === 0
                ? "No messages yet. Messages sent from your Contact page will appear here."
                : "No messages match your search or filter."}
            </p>
          )}

          {hasMessages && (
            <div className={`overflow-x-auto ${isLoading ? "opacity-60" : ""}`}>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b theme-border">
                    <th className="py-3 px-4 font-semibold main-text">
                      Sender
                    </th>
                    <th className="py-3 px-4 font-semibold main-text">
                      Subject
                    </th>
                    <th className="py-3 px-4 font-semibold main-text">Date</th>
                    <th className="py-3 px-4 font-semibold main-text">
                      Status
                    </th>
                    <th className="py-3 px-4 font-semibold main-text text-right">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {messages.map((item) => (
                    <tr key={item._id} className="border-b theme-border">
                      <td className="py-3 px-4">
                        <p
                          className={`${item.isRead ? "font-medium" : "font-bold"} main-text`}
                        >
                          {item.name}
                        </p>
                        <p className="muted-text break-all">{item.email}</p>
                      </td>

                      <td
                        className={`py-3 px-4 main-text ${item.isRead ? "" : "font-bold"}`}
                      >
                        {item.subject}
                      </td>

                      <td className="py-3 px-4 muted-text whitespace-nowrap">
                        {formatDateTime(item.createdAt)}
                      </td>

                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            item.isRead
                              ? "border theme-border muted-text"
                              : "bg-purple-500/10 text-purple-400 border border-purple-500/40"
                          }`}
                        >
                          {item.isRead ? "Read" : "Unread"}
                        </span>
                      </td>

                      <td className="py-3 px-4">
                        <div className="flex justify-end gap-3">
                          <button
                            type="button"
                            onClick={() => openMessage(item)}
                            className="px-4 py-2 rounded-lg border theme-border main-text hover:border-purple-500 hover:text-purple-400 transition"
                          >
                            View
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeleteId(item._id)}
                            className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white transition"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-between gap-4 mt-6">
              <button
                type="button"
                onClick={() => setPage(page - 1)}
                disabled={page <= 1 || isLoading}
                className="px-4 py-2 rounded-lg border theme-border main-text hover:border-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Previous
              </button>

              <p className="muted-text text-sm">
                Page {pagination.page} of {pagination.totalPages}
              </p>

              <button
                type="button"
                onClick={() => setPage(page + 1)}
                disabled={page >= pagination.totalPages || isLoading}
                className="px-4 py-2 rounded-lg border theme-border main-text hover:border-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Next
              </button>
            </div>
          )}
        </div>

        {selected && (
          <MessageDetailsModal
            message={selected}
            isLoading={isDetailLoading}
            isUpdating={isUpdating}
            onClose={closeDetails}
            onToggleRead={toggleRead}
            onDelete={setDeleteId}
          />
        )}

        <DeleteModal
          isOpen={deleteId !== null}
          onClose={() => setDeleteId(null)}
          onConfirm={confirmDelete}
          title="Delete this message?"
          message="This message will be permanently deleted. This action cannot be undone."
        />
      </div>
    </section>
  );
};

export default Messages;
