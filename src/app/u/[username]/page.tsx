"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, ChevronLeft, Dice5 } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

const SUGGESTIONS = [
  "What is your biggest secret?",
  "Who is your crush? 😍",
  "Top 3 favorite movies?",
  "Tell me something I don't know...",
  "If you could travel anywhere, where would it be?",
  "Worst date experience?",
  "Most embarrassing moment?"
];

export default function PublicMessagePage() {
  const { username } = useParams();
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const randomSuggestion = () => {
    const random = SUGGESTIONS[Math.floor(Math.random() * SUGGESTIONS.length)];
    const text = message ? message + "\n" + random : random;
    setMessage(text.substring(0, 300));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setStatus('sending');
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientId: (username as string).toLowerCase(),
          content: message.trim()
        })
      });

      if (res.ok) {
        setStatus('success');
        setMessage("");
      } else {
        throw new Error("Failed");
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div className="ngl-container">
      <main className="container main-content">
        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div
              key="success"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="success-view text-center"
            >
              <div className="success-icon-bg">
                <CheckCircle2 size={80} color="white" />
              </div>
              <h2 className="mt-8 text-3xl font-bold text-white">Sent!</h2>
              <p className="mt-4 text-white opacity-90">Your anonymous message is on its way.</p>

              <button
                onClick={() => setStatus('idle')}
                className="btn-white mt-10"
              >
                Send another message
              </button>

              <div className="mt-20">
                <Link href="/" className="get-your-own">
                  Get your own messages!
                </Link>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="card"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="ngl-card-wrapper"
            >
              <div className="ngl-card shadow-2xl">
                <div className="ngl-card-header">
                  <div className="avatar-small">{username?.toString().charAt(0).toUpperCase()}</div>
                  <div className="user-details">
                    <span className="send-to-label">send me anonymous messages!</span>
                    <h3 className="user-handle">@{username}</h3>
                  </div>
                </div>

                <div className="textarea-wrapper">
                  <textarea
                    placeholder="send me anonymous messages!"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    maxLength={300}
                    disabled={status === 'sending'}
                  />
                  <button type="button" onClick={randomSuggestion} className="dice-btn">
                    <Dice5 size={24} />
                  </button>
                </div>
              </div>

              <div className="disclaimer-text">
                🔒 anonymous messaging
              </div>

              <button
                onClick={handleSubmit}
                className="btn-ngl-send mt-6"
                disabled={status === 'sending' || !message.trim()}
              >
                {status === 'sending' ? 'Sending...' : 'Send!'}
              </button>

              <div className="terms-link">
                by clicking send, you agree to our <u>Terms</u>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <style jsx>{`
        .ngl-container {
          min-height: 100vh;
          background: #000000;
          display: flex;
          flex-direction: column;
          padding-top: 60px;
        }

        .main-content {
          width: 100%;
          max-width: 400px !important;
        }

        .ngl-card-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .ngl-card {
          background: #111111;
          width: 100%;
          border-radius: 35px;
          padding: 30px;
          display: flex;
          flex-direction: column;
          gap: 20px;
          border: 1px solid #330000;
          box-shadow: 0 12px 40px rgba(255, 0, 0, 0.1);
        }

        .ngl-card-header {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .avatar-small {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: #000000;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: #FF0000;
          font-size: 20px;
          border: 1px solid #FF0000;
        }

        .send-to-label {
          font-size: 14px;
          color: #8B0000;
          display: block;
          margin-bottom: 2px;
        }

        .user-handle {
          font-size: 18px;
          font-weight: 800;
          color: #FF0000;
        }

        .textarea-wrapper {
          position: relative;
          background: #000000;
          border-radius: 20px;
          padding: 20px;
          border: 1px solid #330000;
        }

        textarea {
          width: 100%;
          height: 150px;
          border: none;
          background: transparent;
          outline: none;
          font-size: 20px;
          font-weight: 600;
          color: #FF0000;
          resize: none;
          padding-bottom: 40px;
        }

        textarea::placeholder {
          color: #440000;
        }

        .dice-btn {
          position: absolute;
          bottom: 15px;
          right: 15px;
          background: #111111;
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FF0000;
          transition: all 0.2s;
          border: 1px solid #330000;
        }

        .dice-btn:hover {
          background: #330000;
          transform: rotate(15deg);
        }

        .btn-ngl-send {
          background: #FF0000;
          color: #000;
          width: 100%;
          padding: 20px;
          border-radius: 50px;
          font-size: 22px;
          font-weight: 900;
          box-shadow: 0 10px 20px rgba(255, 0, 0, 0.2);
          transition: all 0.2s;
        }

        .btn-ngl-send:active {
          transform: scale(0.95);
        }

        .disclaimer-text {
          margin-top: 15px;
          color: #8B0000;
          font-size: 14px;
          font-weight: 600;
          opacity: 0.9;
        }

        .terms-link {
          margin-top: 20px;
          color: #440000;
          font-size: 12px;
          opacity: 0.6;
        }

        .success-view {
          padding-top: 40px;
        }

        .success-icon-bg {
          width: 140px;
          height: 140px;
          background: rgba(255, 0, 0, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          border: 1px solid #FF0000;
        }

        .btn-white {
          background: #FF0000;
          color: #000;
          padding: 15px 30px;
          border-radius: 50px;
          font-weight: 800;
          font-size: 18px;
        }

        .get-your-own {
          background: #111111;
          padding: 12px 24px;
          border-radius: 50px;
          color: #FF0000;
          font-weight: 700;
          border: 1px solid #330000;
        }

        .text-3xl { font-size: 32px; color: #FF0000; }
      `}</style>
    </div>
  );
}
