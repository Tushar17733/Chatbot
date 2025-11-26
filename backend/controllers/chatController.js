import model from '../config/gemini.js';
import fs from 'fs';
import path from 'path';


const filePath = path.resolve('data/chats.json');


export const askQuestion = async (req, res) => {
try {
const { message } = req.body;


const result = await model.generateContent(message);
const reply = result.response.text();


const chats = JSON.parse(fs.readFileSync(filePath));


chats.push({
user: message,
bot: reply,
time: new Date().toISOString()
});


fs.writeFileSync(filePath, JSON.stringify(chats, null, 2));


res.json({ reply });
} catch (error) {
res.status(500).json({ error: error.message });
}
};