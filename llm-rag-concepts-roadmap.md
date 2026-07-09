# Learning LLMs & RAG — Concept Roadmap

**Goal:** understand the concepts behind LLM apps and RAG well enough to build them and explain them.
**Who this is for:** a web developer with DSA + system-design fundamentals. No ML / data-science background needed. Almost no math.

## How to use this doc

- Go **in order** — each step depends on the ones before it.
- For every step: read/watch the resource **once**, then build the tiny thing described. Concepts stick when you build them by hand, not when you re-watch videos.
- Rule of thumb: for every hour of video, spend two building.
- Don't touch fine-tuning or frameworks (LangChain/LlamaIndex) until you've hand-built RAG once. You won't know what they're saving you from otherwise.
- Links can move over time. If one 404s, search the resource's title — it'll still be findable.

---

## Day-by-day schedule (6 weeks, ~2.5 hrs/day)

**Day 1 = tomorrow.** This is a 5-days-a-week plan (30 working days). Weekends are deliberately left free — use them to catch up if you slip, keep building, or rest. Don't skip the build days; they're where the learning actually happens. If a day runs long, push the rest to the weekend rather than rushing.

**Week 1 — Foundations & control**
- Day 1 — Step 0: setup, API key, first `fetch` call. Then start Step 1 (Karpathy talk, part 1).
- Day 2 — Step 1: finish the talk, play with the tokenizer and `temperature`. *Checkpoint: explain statelessness.*
- Day 3 — Step 2: Illustrated Transformer (attention intuition).
- Day 4 — Step 2: embeddings / Word2vec. *Checkpoint: explain hallucination.*
- Day 5 — Step 3: message roles + start the prompt-engineering tutorial.

**Week 2 — Prompting & tools**
- Day 6 — Step 3: few-shot / in-context learning, chain-of-thought.
- Day 7 — Step 3: structured JSON output; make a flaky prompt reliable. *Checkpoint.*
- Day 8 — Step 4: tool / function calling — read the docs, understand the RPC pattern.
- Day 9 — Step 4: build one working tool call end to end.
- Day 10 — Step 4: streaming; review the week and fill gaps.

**Week 3 — RAG core (the big one)**
- Day 11 — Step 5: chunking, embeddings, vector-DB concept. Draw the full RAG data flow.
- Day 12 — Step 5: ANN search, cosine similarity, HNSW-as-a-graph intuition.
- Day 13 — Step 5 build: chunk your documents and embed each chunk.
- Day 14 — Step 5 build: store vectors + implement cosine-similarity search.
- Day 15 — Step 5 build: wire retrieval into the prompt — naive RAG working end to end. *Checkpoint.*

**Week 4 — Better retrieval & evaluation**
- Day 16 — Step 6: hybrid search + BM25 concept.
- Day 17 — Step 6: reranking; add it to your project.
- Day 18 — Step 6: query transformation + metadata filtering.
- Day 19 — Step 7: evaluation concepts; build a 10-pair golden dataset.
- Day 20 — Step 7: score your RAG app; measure groundedness. *Checkpoint.*

**Week 5 — Agents**
- Day 21 — Step 8: the agent loop + ReAct pattern.
- Day 22 — Step 8: memory (short-term vs long-term = RAG again).
- Day 23 — Step 8 build: an agent that uses 2–3 real tools.
- Day 24 — Step 8 build: finish it; understand why agents fail (compounding errors).
- Day 25 — Buffer: polish the agent, catch up on anything unfinished.

**Week 6 — Production & capstone**
- Day 26 — Step 9: token economics + prompt caching.
- Day 27 — Step 9: guardrails + observability.
- Day 28 — Step 9: prompt injection / OWASP LLM Top 10. Harden one project.
- Day 29 — Capstone: pick your best project, deploy it into a real site.
- Day 30 — Capstone: write a README explaining the architecture and tradeoffs. **Done.**

That lands you inside 1.5 months with buffer to spare. If you fall behind, protect the **build days** (Steps 5, 8) and compress the reading days — understanding survives a rushed video, not a skipped project.

---

## Step 0 — Setup (do this first, ~30 min)

You are **not** using Claude Pro for this — that's the chat app and doesn't include API access. To build, you need an **API key** billed per token.

- [ ] Create an account at **platform.claude.com** (or **platform.openai.com**). New accounts get a small free credit (~$5) — plenty for learning.
- [ ] Learn on the **cheap models** (Claude Haiku, or GPT-mini). Pennies per experiment.
- [ ] Make one raw `fetch` call to the API from a script and print the reply. That's your "hello world."

**Resources**
- Anthropic API docs — https://docs.claude.com/en/api/overview *(free)*
- OpenAI API quickstart — https://platform.openai.com/docs *(free)*

---

## Step 1 — What an LLM actually is (mental model)

**Understand:** an LLM is a function `tokens -> probability distribution over the next token`. Generation = sample a token, append it, repeat (**autoregressive**). Key ideas: **tokens/tokenization**, the **context window** (fixed-size input buffer), and **sampling controls** (`temperature`, `top-p`, `top-k`). Most important insight for you: **the model is stateless** — it has no memory between calls. "Conversation memory" is just you resending the whole history each time (like stateless HTTP).

- [ ] Explain why a chatbot "forgets" and what actually happens on each turn.
- [ ] Play with `temperature` and watch outputs change.

**Resources**
- Andrej Karpathy — "Intro to Large Language Models" (YouTube, ~1 hr) *(free)* — the single best beginner talk.
- OpenAI Tokenizer (interactive) — https://platform.openai.com/tokenizer *(free)* — see tokenization live.

---

## Step 2 — What's inside (intuition only, no matrix math)

**Understand:** two ideas. **Embeddings** — text maps to vectors where semantic similarity = geometric closeness. This is the most important idea in the field; it powers both model internals and RAG retrieval. **Attention** — each token weighs which other tokens are relevant when predicting the next one; that's how the model uses context. Consequence to grasp deeply: **hallucination** (the model predicts *plausible* tokens, not *true* ones — no fact lookup happens) and the **knowledge cutoff** (only knows its training data). These two gaps are exactly what RAG fixes.

- [ ] Explain why an LLM confidently makes things up, in terms of next-token prediction.

**Resources**
- Jay Alammar — "The Illustrated Transformer" — https://jalammar.github.io/illustrated-transformer/ *(free)* — attention without the math.
- Jay Alammar — "The Illustrated Word2vec" — https://jalammar.github.io/illustrated-word2vec/ *(free)* — embeddings intuition.

---

## Step 3 — Controlling the model through the prompt

**Understand:** the message **roles** (`system` = behavior/rules, `user`, `assistant`). Techniques: **few-shot / in-context learning** (examples in the prompt change behavior with no retraining), **chain-of-thought** (step-by-step reasoning improves multi-step tasks), and **structured output** (constrain to valid JSON so you can map it to code/UI). Treat a prompt like an API contract.

- [ ] Take a flaky prompt and make it reliable using roles + examples + a JSON schema.

**Resources**
- Anthropic — Prompt Engineering docs + interactive tutorial — https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview *(free)*
- Learn Prompting — https://learnprompting.org *(free)* — thorough, practical.

---

## Step 4 — Extending the model past chat

**Understand:** **tool / function calling** — you describe functions to the model; instead of answering, it emits a structured request like `getWeather("Delhi")`. *You* run it and feed the result back. The model becomes a planner/dispatcher (it's an RPC pattern with a dispatch table). This is the mechanism under every "agent." Also learn **streaming** (tokens arrive incrementally over SSE) as a UX concept.

- [ ] Explain how a model "uses a tool" even though it never runs code itself.
- [ ] Build one working tool call (e.g. model calls a function you wrote).

**Resources**
- Anthropic — Tool use docs — https://docs.claude.com/en/docs/build-with-claude/tool-use *(free)*
- OpenAI Cookbook — https://cookbook.openai.com *(free)* — copy-pasteable recipes for function calling, structured output, etc.

---

## Step 5 — RAG, decomposed (the core payoff)

**Understand:** the model doesn't know your private/recent data, and you can't fit whole document sets in the context window — so you retrieve only relevant pieces per query. Pipeline: **chunk** documents (chunk size + overlap trade context vs. precision) -> **embed** each chunk into a vector -> store in a **vector database** (a specialized index for **approximate nearest-neighbor (ANN)** search; **cosine similarity** is the metric; **HNSW** is a navigable-small-world *graph* you traverse — a graph algorithm, not magic) -> at query time, embed the question, find top-k nearest chunks, paste them into the prompt, generate a grounded answer. **Retrieve, augment, generate.** Mentally: a semantic index in front of a generator; retrieval is the query planner. Your DSA background already covers 80% of what a vector DB is.

- [ ] Draw the full RAG data flow and name what each stage does and why.
- [ ] **Build naive RAG by hand, no framework:** chunk -> embed -> store in a plain array -> cosine similarity search -> stuff into prompt. ~50 lines.

**Resources**
- DeepLearning.AI — "Retrieval Augmented Generation (RAG)" (Coursera, 5 modules, hands-on) — https://www.coursera.org/learn/retrieval-augmented-generation *(free to audit)*
- DeepLearning.AI — "LangChain: Chat with Your Data" — https://www.deeplearning.ai/short-courses/ *(free)* — RAG components explained.
- (JS devs) Scrimba — build a RAG chatbot with LangChain.js (~1.5 hr, uses Supabase + OpenAI) *(free)* — search "Scrimba LangChain.js chatbot."

---

## Step 6 — Why naive RAG breaks, and the fixes

**Understand:** pure vector search misses exact terms (part numbers, names), so use **hybrid search** — combine semantic vectors with keyword search (**BM25**) and merge rankings. **Reranking** = a second-stage model reorders retrieved candidates for precision (retrieve broad, rerank tight). Round out with **query transformation** (rewrite/expand the question before searching) and **metadata filtering** (restrict the search space). This is the gap between a demo and something that works on real data.

- [ ] Add hybrid search or a reranker to your Step 5 project and see retrieval improve.

**Resources**
- DeepLearning.AI — "Building and Evaluating Advanced RAG" (short course) *(free)* — sentence-window & auto-merging retrieval.
- LlamaIndex docs — https://docs.llamaindex.ai *(free)* — the reference for retrieval techniques.

---

## Step 7 — Evaluation (the underrated step)

**Understand:** you can't improve what you can't measure. **Retrieval metrics** (precision/recall, hit rate — did the right chunk get fetched?), **generation metrics** (groundedness/faithfulness — is the answer supported by retrieved text or hallucinated anyway?), and tooling concepts: **golden datasets** (fixed question -> expected-answer pairs) and **LLM-as-judge** (a model scores outputs at scale). This is also the skill hiring managers look for most.

- [ ] Build a tiny golden dataset (10 Q/A pairs) and score your RAG app on it.

**Resources**
- DeepLearning.AI — evaluation-focused short courses (e.g. "Evaluating AI Agents") *(free)*
- Ragas (open-source RAG eval) — https://docs.ragas.io *(free)* — concrete metrics to compute.

---

## Step 8 — Agents (concepts, not frameworks)

**Understand:** an **agent** is an LLM in a loop with tools and a goal — reason, pick a tool, observe result, decide next step, repeat. It's a state machine / event loop where the LLM is the policy function. Learn the **ReAct** pattern (interleave reasoning + acting) and **memory** (short-term = conversation you resend; long-term = stored facts you retrieve — which is just RAG again). Also understand *why* agents are unreliable: errors compound each loop.

- [ ] Build one agent that uses 2–3 real tools to complete a task. Keep it grounded.

**Resources**
- DeepLearning.AI — "Functions, Tools and Agents with LangChain" *(free)*
- "ReAct: Synergizing Reasoning and Acting in Language Models" (paper) *(free)* — read the intro for the pattern; skip the benchmarks.

---

## Step 9 — Production concepts (your systems background pays off)

**Understand:** **token economics** (cost = input + output tokens; pick the cheapest model that works), **prompt caching** (reuse repeated context cheaply), **latency** (streaming, smaller models), **guardrails** (validate inputs/outputs), **observability** (trace every LLM call). Take **prompt injection** seriously: retrieved documents and user input arrive in the same channel as your instructions, so hostile text can hijack the model — it's an injection attack, conceptually identical to SQL injection. Treat all retrieved/user content as untrusted.

- [ ] Add caching + a cost log + basic input/output guardrails to one earlier project.

**Resources**
- Anthropic — prompt caching & cost docs — https://docs.claude.com *(free)*
- OWASP — "Top 10 for LLM Applications" *(free)* — the security checklist; search the title.

---

## Core references you'll reuse throughout

- **DeepLearning.AI short courses** — https://www.deeplearning.ai/courses *(free)* — best value anywhere; ~10–12 hrs covers the whole stack.
- **A curated, always-updated link hub** — https://github.com/louisfb01/start-llms *(free)* — good for discovering more.
- **Book (optional, reference not a gate):** Chip Huyen, *AI Engineering* — deeper conceptual spine on building apps with foundation models.
- **Framework docs (only after hand-building):** Vercel AI SDK https://ai-sdk.dev · LlamaIndex https://docs.llamaindex.ai · LangChain https://docs.langchain.com

---

## The one rule

Build more than you watch. A half-finished project that handles real data teaches you more than all nine steps watched with nothing built. Every step above has a checkbox that produces something — do those, and the concepts take care of themselves.
