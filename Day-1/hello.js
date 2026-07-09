const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    model: 'openai/gpt-5-nano',
    messages: [
      {
        role: 'user',
        content: 'In one sentence, what is an LLM?',
      },
    ],
  }),
});

const data = await response.json();
console.log('Model:', data.model);
console.log('Reply:', data.choices[0].message.content);
console.log('Usage:', data.usage);
