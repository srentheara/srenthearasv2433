const axios = require("axios");
require("dotenv").config();

const API = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
let offset = 0;

async function runbot() {
    const res = await axios.get(`${API}/getUpdates`, {
        params: { offset, timeout: 30 },
    });

    for (const u of res.data.result) {
        offset = u.update_id + 1;

        if (u.message?.text) {
            const chatId = u.message.chat.id;
            const text = u.message.text.toLowerCase();
            let reply = "I don't undertand";

            if (text === "hi") reply = "Hello";
            else if (text === "how are you") reply = "I'm akey, thank you";
            else if (text === "where are you study")
                reply = "I'm studying at SETEC institute";

            await axios.post(`${API}/sendMessage`, {
                chat_id: chatId,
                text: reply,
            });
        }
    }

    setTimeout(runbot, 3000);
}

runbot();
