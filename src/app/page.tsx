"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [username, setUsername] = useState("");
  const router = useRouter();

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      localStorage.setItem("user", JSON.stringify({
        username: username.trim(),
        id: username.trim().toLowerCase()
      }));
      router.push("/dashboard");
    }
  };

  return (
    <div className="landing-page">
      {/* Floating Emojis Background */}
      <div className="emoji-background">
        <span className="floating-emoji e1">🔥</span>
        <span className="floating-emoji e2">💖</span>
        <span className="floating-emoji e3">👻</span>
        <span className="floating-emoji e4">🤫</span>
        <span className="floating-emoji e5">😈</span>
        <span className="floating-emoji e6">💎</span>
        <span className="floating-emoji e7">👑</span>
        <span className="floating-emoji e8">💌</span>
        <span className="floating-emoji e9">✨</span>
        <span className="floating-emoji e10">👀</span>
      </div>

      <header className="landing-header">
        <h1 className="logo">Ask whatever you want</h1>
        <div className="lang">English</div>
      </header>

      <main className="container main-content">
        <motion.div
          className="hero-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="title">get honest messages on Instagram</h2>

          <form onSubmit={handleStart} className="start-form">
            <div className="input-box">
              <span className="at">@</span>
              <input
                type="text"
                placeholder="enter instagram handle..."
                className="landing-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn-ngl-main">
              Done!
            </button>
          </form>
        </motion.div>

        <section className="steps-section">
          <div className="step">
            <div className="step-num">1</div>
            <div className="step-text">
              <h3>copy your link</h3>
              <p>your link is unique to you</p>
            </div>
          </div>
          <div className="step">
            <div className="step-num">2</div>
            <div className="step-text">
              <h3>share on story</h3>
              <p>share it on your instagram story</p>
            </div>
          </div>
          <div className="step">
            <div className="step-num">3</div>
            <div className="step-text">
              <h3>get messages</h3>
              <p>see what people really think</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
