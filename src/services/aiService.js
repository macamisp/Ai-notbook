export const aiService = {
    generateText: async (prompt) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(`Here is a generated response for: "${prompt}". \n\nThis is a mock AI response that simulates a helpful assistant. It can summarize text, generate ideas, or help you write better notes.`);
            }, 1500);
        });
    },

    summarize: async (text) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(`Summary: This text discusses ${text.substring(0, 20)}... and provides key insights into the topic.`);
            }, 1500);
        });
    }
};
