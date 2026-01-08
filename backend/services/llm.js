const axios = require("axios");

async function callLLM(reviewText, rating) {
  const prompt = `
User gave a ${rating}-star rating.

Review:
"${reviewText}"

Tasks:
1. Write a polite response to the user.
2. Summarize the feedback for admin.
3. Suggest an internal action.

Return JSON:
{
  "userResponse": "...",
  "summary": "...",
  "action": "..."
}
`;

  const response = await axios.post(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      model: "mistralai/mistral-7b-instruct",
      messages: [{ role: "user", content: prompt }],
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data.choices[0].message.content;
}

module.exports = callLLM;
