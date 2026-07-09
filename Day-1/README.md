# Day 1 — Step 0: Hello World (OpenRouter)

One raw `fetch` call to an LLM over plain HTTP. No SDK, no framework.

## Run it

1. Create a key at https://openrouter.ai/keys
2. Copy the env template and paste your key:
   ```bash
   cp .env.example .env
   # then edit .env and replace "your-key-here" with your real key
   ```
3. Run:
   ```bash
   npm start
   ```

You should see the model's one-sentence answer plus the token usage.

## What to notice
- **You called a function over the network.** That's all an LLM app is at the base layer.
- **`messages` is an array of roles.** Right now just one `user` message — roles come back in Step 3.
- **`usage` shows input + output tokens.** That's exactly what you pay for (Step 9: token economics).
- Change the `content` string or the `MODEL` slug in `hello.js` and re-run to see what changes.

No `npm install` needed — Node 18+ has global `fetch`, and `--env-file` loads `.env` natively.
