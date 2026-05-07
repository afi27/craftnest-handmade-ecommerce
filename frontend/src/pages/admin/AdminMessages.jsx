import { useEffect, useState } from "react";
import {
  deleteContactMessage,
  getContactMessages,
} from "../../api/contactApi";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchMessages = async () => {
    try {
      setIsLoading(true);
      setError("");

      const response = await getContactMessages();
      setMessages(response.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong while fetching messages."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleDelete = async (messageId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmed) return;

    try {
      setActionLoadingId(messageId);
      setError("");
      setSuccessMessage("");

      await deleteContactMessage(messageId);

      setMessages((prevMessages) =>
        prevMessages.filter((message) => message.id !== messageId)
      );

      setSuccessMessage("Message deleted successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete message. Please try again."
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  if (isLoading) {
    return <Loader text="Loading customer messages..." />;
  }

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
          Customer Support
        </p>

        <h1 className="mt-3 text-4xl font-extrabold text-text-dark">
          Contact Messages
        </h1>

        <p className="mt-3 max-w-2xl leading-7 text-text-muted">
          View customer queries, product questions, order concerns, and support
          messages submitted from the contact page.
        </p>
      </div>

      {successMessage && (
        <div className="mb-5 rounded-2xl border border-success bg-green-50 p-4 text-sm font-semibold text-success">
          {successMessage}
        </div>
      )}

      {error && (
        <div className="mb-5 rounded-2xl border border-danger bg-red-50 p-4 text-sm font-semibold text-danger">
          {error}
        </div>
      )}

      {messages.length === 0 ? (
        <EmptyState
          title="No messages found"
          message="Customer messages will appear here after users submit the contact form."
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {messages.map((message) => (
            <article key={message.id} className="card-soft p-6">
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
                    Message #{message.id}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-text-dark">
                    {message.name}
                  </h2>
                </div>

                <button
                  type="button"
                  disabled={actionLoadingId === message.id}
                  onClick={() => handleDelete(message.id)}
                  className="rounded-full border border-danger px-4 py-2 text-xs font-bold text-danger transition hover:bg-danger hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {actionLoadingId === message.id ? "Deleting..." : "Delete"}
                </button>
              </div>

              <div className="grid gap-2 rounded-3xl bg-muted-surface p-4 text-sm font-semibold text-text-muted">
                <p>Email: {message.email}</p>
                <p>Phone: {message.phone || "Not provided"}</p>
                <p>
                  Received:{" "}
                  {new Date(message.createdAt).toLocaleString("en-PK")}
                </p>
              </div>

              <p className="mt-5 leading-7 text-text-muted">
                {message.message}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}