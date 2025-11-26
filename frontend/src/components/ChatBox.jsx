import { useState } from 'react';
import axios from 'axios';
import Message from './Message';


export default function ChatBox() {
const [messages, setMessages] = useState([]);
const [input, setInput] = useState('');
const [loading, setLoading] = useState(false);


const sendMessage = async () => {
if (!input.trim()) return;


const userMsg = { role: 'user', text: input };
setMessages(prev => [...prev, userMsg]);
setLoading(true);


try {
const res = await axios.post('http://localhost:5000/api/chat/ask', {
message: input
});


const botMsg = { role: 'bot', text: res.data.reply };
setMessages(prev => [...prev, botMsg]);
} catch (err) {
console.error(err);
}


setInput('');
setLoading(false);
};


return (
<div className="w-full max-w-3xl bg-gray-900 text-white rounded-2xl shadow-xl p-6 flex flex-col">
<h1 className="text-2xl font-bold text-center mb-4">🤖 Gemini Chatbot</h1>


<div className="flex-1 overflow-y-auto space-y-4">
{messages.map((msg, idx) => (
<Message key={idx} role={msg.role} text={msg.text} />
))}
{loading && <p className="text-gray-400">Thinking...</p>}
</div>


<div className="flex mt-4">
<input
className="flex-1 p-3 rounded-l-xl bg-gray-800 outline-none"
value={input}
onChange={(e) => setInput(e.target.value)}
placeholder="Ask something..."
onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
/>
<button
onClick={sendMessage}
className="bg-purple-600 px-4 rounded-r-xl hover:bg-purple-700"
>
Send
</button>
</div>
</div>
);
}