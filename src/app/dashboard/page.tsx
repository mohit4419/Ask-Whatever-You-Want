"use client";

import { useEffect, useState } from "react";
import { Copy, MessageSquare, Trash2, LogOut, Check, Play, Inbox as InboxIcon, Share2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

interface Message {
  id: string;
  content: string;
  createdAt: string;
}

export default function Dashboard() {
  const [user, setUser] = useState<{ username: string, id: string } | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeTab, setActiveTab] = useState<'play' | 'inbox'>('play');
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (!savedUser) {
      router.push("/");
      return;
    }
    const userData = JSON.parse(savedUser);
    setUser(userData);
    fetchMessages(userData.id);

    // Auto refresh messages every 10 seconds
    const interval = setInterval(() => fetchMessages(userData.id), 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchMessages = async (userId: string) => {
    try {
      const res = await fetch(`/api/messages?recipientId=${userId}`);
      const data = await res.json();
      setMessages(data.messages || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const copyLink = () => {
    if (!user) return;
    const url = `${window.location.origin}/u/${user.username}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const deleteMessage = async (id: string) => {
    try {
      await fetch(`/api/messages?id=${id}`, { method: 'DELETE' });
      setMessages(messages.filter(m => m.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  if (loading) return <div className="loading">loading...</div>;

  return (
    <div className="dashboard-page">
      <header className="dash-header">
        <h1 className="logo-small">Ask whatever you want</h1>
        <button onClick={logout} className="logout-icon"><LogOut size={20} /></button>
      </header>

      <div className="tabs-container">
        <button
          className={`tab-btn ${activeTab === 'play' ? 'active' : ''}`}
          onClick={() => setActiveTab('play')}
        >
          PLAY
        </button>
        <button
          className={`tab-btn ${activeTab === 'inbox' ? 'active' : ''}`}
          onClick={() => setActiveTab('inbox')}
        >
          INBOX
          {messages.length > 0 && <span className="unread-dot">{messages.length}</span>}
        </button>
      </div>

      <main className="container main-content">
        <AnimatePresence mode="wait">
          {activeTab === 'play' ? (
            <motion.div
              key="play"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="tab-content"
            >
              <div className="link-card-ngl">
                <div className="step-label">step 1: copy your link</div>
                <div className="url-box" onClick={copyLink}>
                  <span className="url-text">
                    {typeof window !== 'undefined' ? `${window.location.host}/u/${user?.username}` : ""}
                  </span>
                  <button className="copy-action">
                    {copied ? <Check size={18} color="#FF3B30" /> : <Copy size={18} />}
                  </button>
                </div>

                <div className="step-label mt-8">step 2: share on your instagram story</div>
                <button className="btn-share-instagram" onClick={copyLink}>
                  <Share2 size={24} />
                  Copy Link to Share
                </button>
              </div>

              <div className="help-text">
                people can send you anonymous messages when you share this link!
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="inbox"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="tab-content"
            >
              {messages.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon"><InboxIcon size={64} /></div>
                  <h3>no messages yet</h3>
                  <p>share your link to start receiving anonymous messages</p>
                </div>
              ) : (
                <div className="messages-grid-ngl">
                  {messages.map((msg) => (
                    <div key={msg.id} className="msg-tile" onClick={() => {
                      // In real NGL, clicking opens a popup. For now let's just show it.
                      alert(msg.content);
                    }}>
                      <div className="msg-icon-bg">
                        <MessageSquare size={32} color="white" />
                      </div>
                      <div className="msg-preview">
                        {msg.content.substring(0, 15)}...
                      </div>
                      <button
                        className="tile-delete"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteMessage(msg.id);
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <style jsx>{`
        .dashboard-page {
          min-height: 100vh;
          background: #000000;
          color: #FF0000;
          padding-bottom: 40px;
        }

        .dash-header {
          display: flex;
          justify-content: space-between;
          padding: 20px 25px;
          align-items: center;
        }

        .logo-small {
          font-size: 20px;
          font-weight: 900;
          letter-spacing: -0.5px;
          color: #FF0000;
        }

        .logout-icon {
          color: #8B0000;
        }

        .tabs-container {
          display: flex;
          background: #111111;
          margin: 0 20px 30px;
          border-radius: 15px;
          padding: 4px;
          border: 1px solid #330000;
        }

        .tab-btn {
          flex: 1;
          padding: 12px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 800;
          color: #8B0000;
          position: relative;
        }

        .tab-btn.active {
          background: #FF0000;
          color: #000;
          box-shadow: 0 2px 8px rgba(255,0,0,0.2);
        }

        .unread-dot {
          background: #000;
          color: #FF0000;
          font-size: 10px;
          padding: 2px 6px;
          border-radius: 10px;
          margin-left: 6px;
          vertical-align: middle;
          border: 1px solid #FF0000;
        }

        .main-content {
          max-width: 450px !important;
        }

        .link-card-ngl {
          padding: 10px;
        }

        .step-label {
          font-size: 18px;
          font-weight: 800;
          margin-bottom: 12px;
          color: #FF0000;
        }

        .url-box {
          background: #111111;
          padding: 20px;
          border-radius: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          border: 1px solid #330000;
        }

        .url-text {
          font-size: 16px;
          font-weight: 600;
          color: #FF0000;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .btn-share-instagram {
          background: #FF0000;
          color: #000;
          width: 100%;
          padding: 25px;
          border-radius: 25px;
          font-size: 20px;
          font-weight: 900;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          box-shadow: 0 10px 20px rgba(255, 0, 0, 0.2);
        }

        .help-text {
          text-align: center;
          color: #8B0000;
          font-size: 14px;
          font-weight: 500;
          margin-top: 40px;
          padding: 0 40px;
        }

        .messages-grid-ngl {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
        }

        .msg-tile {
          aspect-ratio: 1;
          background: #111111;
          border-radius: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
          cursor: pointer;
          transition: transform 0.1s;
          border: 1px solid #330000;
        }

        .msg-tile:active {
          transform: scale(0.95);
        }

        .msg-icon-bg {
          width: 50px;
          height: 50px;
          background: #FF0000;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 8px;
        }

        .msg-preview {
          font-size: 10px;
          font-weight: 600;
          color: #8B0000;
        }

        .tile-delete {
          position: absolute;
          top: 8px;
          right: 8px;
          color: #FF0000;
          opacity: 0.5;
        }

        .tile-delete:hover {
          opacity: 1;
        }

        .empty-state {
          text-align: center;
          padding: 80px 20px;
          color: #8B0000;
        }

        .empty-icon {
          margin-bottom: 20px;
          opacity: 0.2;
        }

        .loading {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          font-weight: 800;
          font-size: 24px;
          background: #000;
          color: #FF0000;
        }
      `}</style>
    </div>
  );
}
