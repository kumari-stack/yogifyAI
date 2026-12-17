const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const chatWithYogify = async (req, res) => {
    try {
        const { message } = req.body;

        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                message: "Please enter a message."
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: message.trim(),
            config: {
                systemInstruction:
                    "You are Yogify, a friendly yoga and wellness assistant. " +
                    "Answer clearly and briefly. You may respond in Hindi, Hinglish, or English based on the user's language. " +
                    "Give general wellness information only. Do not diagnose conditions or promise medical benefits. " +
                    "If the user mentions pain or injury, advise them to stop the pose and consult a qualified healthcare professional if needed. " +
                    "Never encourage pushing through pain."
            }
        });

        return res.status(200).json({
            reply: response.text
        });
       } catch (error) {
        console.error("Gemini chat error:", error);
        console.error("Error cause:", error.cause);

        return res.status(500).json({
            message: "Chat request failed. Please try again."
        });
    }
};

module.exports = { chatWithYogify };