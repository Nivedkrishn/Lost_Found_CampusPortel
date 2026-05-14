import { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext.jsx';
import api from '../services/api.js';
import { io } from 'socket.io-client';

const socket = io(import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000');

const ChatPage = () => {
  const { user } = useContext(AuthContext);
  const [chats, setChats] = useState([]);
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!user) return;
    socket.emit('join', user.id);
  }, [user]);

  useEffect(() => {
    api.get('/chat').then((res) => setChats(res.data.chats)).catch(console.error);
  }, []);

  useEffect(() => {
    socket.on('receiveMessage', (payload) => {
      setChats((prev) => prev.map((chat) => (chat._id === payload.chatId ? { ...chat, messages: [...chat.messages, payload] } : chat)));
    });
    return () => socket.off('receiveMessage');
  }, []);

  const handleSend = async () => {
    if (!selected || !message) return;
    try {
      const payload = { text: message };
      await api.post(`/chat/${selected._id}/message`, payload);
      socket.emit('sendMessage', { ...payload, receiverId: selected.participants.find((p) => p._id !== user.id)._id, chatId: selected._id });
      setMessage('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto grid max-w-6xl gap-6 xl:grid-cols-[320px,1fr]">
        <aside className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6">
          <h2 className="text-2xl font-semibold">Messages</h2>
          <div className="mt-6 space-y-3">
            {chats.length ? chats.map((chat) => {
              const partner = chat.participants.find((p) => p._id !== user.id);
              return (
                <button key={chat._id} onClick={() => setSelected(chat)} className="w-full rounded-2xl border border-slate-700 px-4 py-4 text-left transition hover:border-sky-500">
                  <p className="font-semibold text-white">{partner?.name || 'Unknown'}</p>
                  <p className="mt-1 text-sm text-slate-400">{chat.messages?.[chat.messages.length - 1]?.text || 'Start conversation'}</p>
                </button>
              );
            }) : <p className="text-slate-400">No chats yet.</p>}
          </div>
        </aside>
        <section className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6">
          {selected ? (
            <div className="flex h-full flex-col">
              <div className="mb-6 border-b border-slate-800 pb-5">
                <h2 className="text-2xl font-semibold">Chat with {selected.participants.find((p) => p._id !== user.id)?.name}</h2>
              </div>
              <div className="flex-1 space-y-4 overflow-y-auto pr-2">
                {selected.messages?.map((msg, index) => (
                  <div key={index} className={`rounded-3xl p-4 ${msg.sender === user.id ? 'bg-sky-500/20 self-end text-slate-100' : 'bg-slate-800 text-slate-300'}`}>
                    <p>{msg.text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex gap-3">
                <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write your message..." className="flex-1 rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-sky-500" />
                <button onClick={handleSend} className="rounded-2xl bg-sky-500 px-5 py-3 text-white hover:bg-sky-400">Send</button>
              </div>
            </div>
          ) : (
            <div className="flex h-full items-center justify-center text-slate-400">Select a chat to start messaging.</div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ChatPage;
