import { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

export default function EmailForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const isSending = status === "sending";

  type DataResponse = {
    message: string;
    success: number;
    messageId: string;
    error: any;
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!email.trim()) return;

    setStatus("sending");
    setMessage("");

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to: email,
        }),
      });

      const data: DataResponse = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setMessage(`Sent! Message ID: ${data.messageId}`);
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong");
      }
    } catch (error) {
      setStatus("error");
      setMessage("Failed to reach the server");
    }
  };

  return (
    <div className="container">
      <h1>⚡️ Send Email with Cloudflare Email!</h1>

      <section className="card">
        <p>
          Enter an email address which sends email using the{" "}
          <code>send_email</code> worker bindings.
        </p>

        <form className="send-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="recipient@example.com"
            required
            value={email}
            disabled={isSending}
            onChange={(e) => {
              setEmail(e.target.value);

              if (status !== "idle" && status !== "sending") {
                setStatus("idle");
                setMessage("");
              }
            }}
          />

          <button type="submit" disabled={isSending}>
            {isSending ? "Sending..." : "Send Email"}
          </button>
        </form>

        {message && (
          <p className={`status-message ${status}`}>
            {message}
          </p>
        )}
      </section>

      <style jsx>{`
        .container {
          font-family: Inter, Roboto, 'Helvetica Neue',
            'Arial Nova', 'Nimbus Sans', Arial, sans-serif;
          margin: auto;
          max-width: 740px;
          padding: 2rem 1rem;

        }

        .card {
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 1.5rem;
          margin-top: 1.5rem;
        }

        .send-form {
          display: flex;
          gap: 12px;
          margin-top: 1rem;
        }

        input {
          flex: 1;
          padding: 0.75rem 1rem;
          border-radius: 8px;
          border: 1px solid #d1d5db;
          font-size: 1rem;
        }

        button {
          padding: 0.75rem 1rem;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 1rem;
        }

        button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .status-message {
          margin-top: 1rem;
          font-size: 0.95rem;
        }

        .status-message.success {
          color: green;
        }

        .status-message.error {
          color: red;
        }
      `}</style>
    </div>
  );
}