"use client";

import { useEffect, useRef, useState } from "react";

import { sendMessage } from "@/lib/message";
import { uploadPDF } from "@/lib/upload";
import { getChatMessages } from "@/lib/history";
import {
  createChat,
  getChats
} from "@/lib/chat";
import { Message } from "@/types/chat";

export default function DashboardPage() {

const [chatId,setChatId]=
useState<number|null>(null);

const [chatList,setChatList]=
useState<any[]>([]);

const [message,setMessage]=
useState("");

const [messages,setMessages]=
useState<Message[]>([]);

const [loading,setLoading]=
useState(false);

const fileInputRef=
useRef<HTMLInputElement>(null);



useEffect(()=>{

loadChats();

},[]);



async function loadChats(){

try{

const chats=
await getChats();

setChatList(
chats
);

}catch{

console.log(
"Loading chats failed"
);

}

}



async function handleNewChat(){

const chat=
await createChat();

setChatId(
chat.id
);

setMessages([]);

loadChats();

}



async function selectChat(
id:number
){

setChatId(id);

const data=
await getChatMessages(
id
);

setMessages(
data
);

}



async function handleSend(){

if(
!chatId||
!message.trim()
)return;


const current=
message;


setMessages(
prev=>[
...prev,
{
role:"user",
content:current
}
]
);

setMessage("");

setLoading(true);


const data=
await sendMessage(
chatId,
current
);


setMessages(
prev=>[
...prev,
{
role:"assistant",
content:data.content
}
]
);

setLoading(false);

}



async function handleUpload(
e:any
){

const file=
e.target.files[0];

if(!file)return;

await uploadPDF(
file
);

alert(
"PDF uploaded"
);

}



return(
<>
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

    * { box-sizing: border-box; margin: 0; padding: 0; }

    .rag-root {
      height: 100vh;
      display: flex;
      background: #080b12;
      color: #e2e8f0;
      font-family: 'DM Sans', sans-serif;
      overflow: hidden;
    }

    /* ── SIDEBAR ── */
    .rag-sidebar {
      width: 260px;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      background: #0d1117;
      border-right: 1px solid rgba(255,255,255,0.06);
      padding: 24px 16px;
      gap: 8px;
    }

    .rag-logo {
      font-family: 'Syne', sans-serif;
      font-size: 20px;
      font-weight: 800;
      letter-spacing: -0.5px;
      color: #f8fafc;
      padding: 0 8px 20px;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .rag-logo-icon {
      width: 32px;
      height: 32px;
      border-radius: 10px;
      background: linear-gradient(135deg, #6366f1, #818cf8);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      flex-shrink: 0;
    }

    .rag-btn {
      width: 100%;
      padding: 10px 14px;
      border-radius: 10px;
      border: none;
      cursor: pointer;
      font-family: 'DM Sans', sans-serif;
      font-size: 13.5px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.15s ease;
    }
    .rag-btn-primary {
      background: linear-gradient(135deg, #6366f1 0%, #818cf8 100%);
      color: #fff;
      box-shadow: 0 2px 12px rgba(99,102,241,0.35);
    }
    .rag-btn-primary:hover {
      box-shadow: 0 4px 20px rgba(99,102,241,0.5);
      transform: translateY(-1px);
    }
    .rag-btn-secondary {
      background: rgba(255,255,255,0.05);
      color: #94a3b8;
      border: 1px solid rgba(255,255,255,0.07);
    }
    .rag-btn-secondary:hover {
      background: rgba(255,255,255,0.09);
      color: #e2e8f0;
    }

    .rag-section-label {
      font-size: 10.5px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #475569;
      padding: 12px 8px 6px;
    }

    .rag-chat-item {
      padding: 10px 12px;
      border-radius: 9px;
      cursor: pointer;
      font-size: 13.5px;
      color: #64748b;
      transition: all 0.15s ease;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      border: 1px solid transparent;
    }
    .rag-chat-item:hover {
      background: rgba(255,255,255,0.05);
      color: #cbd5e1;
    }
    .rag-chat-item.active {
      background: rgba(99,102,241,0.12);
      color: #a5b4fc;
      border-color: rgba(99,102,241,0.25);
    }

    /* ── MAIN ── */
    .rag-main {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .rag-topbar {
      padding: 0 28px;
      height: 56px;
      display: flex;
      align-items: center;
      border-bottom: 1px solid rgba(255,255,255,0.06);
      background: rgba(8,11,18,0.8);
      backdrop-filter: blur(8px);
      gap: 10px;
      flex-shrink: 0;
    }
    .rag-topbar-badge {
      font-family: 'Syne', sans-serif;
      font-size: 11px;
      font-weight: 700;
      color: #64748b;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
    .rag-topbar-id {
      font-family: 'Syne', sans-serif;
      font-size: 13px;
      font-weight: 600;
      color: #a5b4fc;
      background: rgba(99,102,241,0.1);
      border: 1px solid rgba(99,102,241,0.2);
      padding: 2px 10px;
      border-radius: 20px;
    }

    /* ── MESSAGES ── */
    .rag-messages {
      flex: 1;
      overflow-y: auto;
      padding: 32px 28px;
      display: flex;
      flex-direction: column;
      gap: 24px;
      scrollbar-width: thin;
      scrollbar-color: rgba(255,255,255,0.08) transparent;
    }
    .rag-messages::-webkit-scrollbar { width: 4px; }
    .rag-messages::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 4px; }

    .rag-empty {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      opacity: 0.35;
      user-select: none;
    }
    .rag-empty-icon {
      font-size: 40px;
    }
    .rag-empty-text {
      font-family: 'Syne', sans-serif;
      font-size: 15px;
      font-weight: 600;
      color: #94a3b8;
    }

    .rag-msg-row {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      animation: msgIn 0.2s ease;
    }
    @keyframes msgIn {
      from { opacity: 0; transform: translateY(6px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .rag-msg-row.user { flex-direction: row-reverse; }

    .rag-avatar {
      width: 32px;
      height: 32px;
      border-radius: 10px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 700;
      font-family: 'Syne', sans-serif;
    }
    .rag-avatar.ai {
      background: linear-gradient(135deg, #6366f1, #818cf8);
      color: #fff;
      box-shadow: 0 2px 10px rgba(99,102,241,0.4);
    }
    .rag-avatar.user {
      background: rgba(255,255,255,0.08);
      color: #94a3b8;
      border: 1px solid rgba(255,255,255,0.1);
    }

    .rag-bubble-wrap { display: flex; flex-direction: column; gap: 4px; max-width: 68%; }
    .rag-msg-row.user .rag-bubble-wrap { align-items: flex-end; }

    .rag-sender {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #475569;
      padding: 0 4px;
    }

    .rag-bubble {
      padding: 13px 16px;
      border-radius: 14px;
      font-size: 14.5px;
      line-height: 1.65;
      color: #cbd5e1;
    }
    .rag-bubble.ai {
      background: #111827;
      border: 1px solid rgba(255,255,255,0.07);
      border-radius: 4px 14px 14px 14px;
    }
    .rag-bubble.user {
      background: linear-gradient(135deg, #4f46e5, #6366f1);
      color: #e0e7ff;
      border-radius: 14px 4px 14px 14px;
      box-shadow: 0 2px 12px rgba(99,102,241,0.3);
    }

    .rag-typing {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 0 0 4px;
      animation: msgIn 0.2s ease;
    }
    .rag-typing-dots {
      display: flex;
      gap: 5px;
      padding: 14px 18px;
      background: #111827;
      border: 1px solid rgba(255,255,255,0.07);
      border-radius: 4px 14px 14px 14px;
    }
    .rag-typing-dots span {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #6366f1;
      animation: dot 1.2s infinite ease-in-out;
    }
    .rag-typing-dots span:nth-child(2) { animation-delay: 0.2s; }
    .rag-typing-dots span:nth-child(3) { animation-delay: 0.4s; }
    @keyframes dot {
      0%,80%,100% { opacity: 0.2; transform: scale(0.8); }
      40% { opacity: 1; transform: scale(1.1); }
    }

    /* ── INPUT BAR ── */
    .rag-inputbar {
      padding: 16px 28px 20px;
      border-top: 1px solid rgba(255,255,255,0.06);
      background: #080b12;
    }
    .rag-input-inner {
      display: flex;
      gap: 10px;
      align-items: center;
      background: #111827;
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 14px;
      padding: 6px 6px 6px 18px;
      transition: border-color 0.15s ease;
    }
    .rag-input-inner:focus-within {
      border-color: rgba(99,102,241,0.5);
      box-shadow: 0 0 0 3px rgba(99,102,241,0.08);
    }
    .rag-input-field {
      flex: 1;
      background: transparent;
      border: none;
      outline: none;
      font-family: 'DM Sans', sans-serif;
      font-size: 14.5px;
      color: #e2e8f0;
      padding: 8px 0;
    }
    .rag-input-field::placeholder { color: #334155; }
    .rag-send-btn {
      padding: 10px 20px;
      background: linear-gradient(135deg, #6366f1, #818cf8);
      color: #fff;
      border: none;
      border-radius: 10px;
      font-family: 'Syne', sans-serif;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      letter-spacing: 0.03em;
      transition: all 0.15s ease;
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }
    .rag-send-btn:hover:not(:disabled) {
      box-shadow: 0 4px 16px rgba(99,102,241,0.45);
      transform: translateY(-1px);
    }
    .rag-send-btn:disabled { opacity: 0.4; cursor: not-allowed; }
  `}</style>

  <div className="rag-root">

    {/* ── SIDEBAR ── */}
    <aside className="rag-sidebar">

      <div className="rag-logo">
        <div className="rag-logo-icon">⚡</div>
        AI RAG
      </div>

      <button onClick={handleNewChat} className="rag-btn rag-btn-primary">
        <span>＋</span> New Chat
      </button>

      <button onClick={() => fileInputRef.current?.click()} className="rag-btn rag-btn-secondary">
        <span>📄</span> Upload PDF
      </button>

      <input
        type="file"
        ref={fileInputRef}
        accept=".pdf"
        onChange={handleUpload}
        className="hidden"
        style={{ display: "none" }}
      />

      <div className="rag-section-label">Chats</div>

      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {chatList.map((chat) => (
          <div
            key={chat.id}
            onClick={() => selectChat(chat.id)}
            className={`rag-chat-item${chatId === chat.id ? " active" : ""}`}
          >
            💬 {chat.title}
          </div>
        ))}
      </div>

    </aside>

    {/* ── MAIN ── */}
    <main className="rag-main">

      {/* Topbar */}
      <div className="rag-topbar">
        <span className="rag-topbar-badge">Chat</span>
        {chatId !== null
          ? <span className="rag-topbar-id">#{chatId}</span>
          : <span style={{ color: "#334155", fontSize: 13 }}>No chat selected</span>
        }
      </div>

      {/* Messages */}
      <div className="rag-messages">

        {messages.length === 0 && !loading && (
          <div className="rag-empty">
            <div className="rag-empty-icon">💬</div>
            <div className="rag-empty-text">
              {chatId ? "Send a message to start" : "Select or create a chat"}
            </div>
          </div>
        )}

        {messages.map((msg, index) => (
          <div key={index} className={`rag-msg-row${msg.role === "user" ? " user" : ""}`}>
            <div className={`rag-avatar${msg.role === "user" ? " user" : " ai"}`}>
              {msg.role === "user" ? "U" : "AI"}
            </div>
            <div className="rag-bubble-wrap">
              <div className="rag-sender">
                {msg.role === "user" ? "You" : "Assistant"}
              </div>
              <div className={`rag-bubble${msg.role === "user" ? " user" : " ai"}`}>
                {msg.content}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="rag-typing">
            <div className="rag-avatar ai">AI</div>
            <div className="rag-typing-dots">
              <span /><span /><span />
            </div>
          </div>
        )}

      </div>

      {/* Input bar */}
      <div className="rag-inputbar">
        <div className="rag-input-inner">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            placeholder="Ask something…"
            className="rag-input-field"
          />
          <button
            onClick={handleSend}
            disabled={loading || !chatId || !message.trim()}
            className="rag-send-btn"
          >
            Send ↑
          </button>
        </div>
      </div>

    </main>

  </div>
</>
);

}