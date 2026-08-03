# Experiment Report: Prompted Self-Verification

**Author:** Rachana (Rach)  
**Goal:** Understand how tweaking prompts step-by-step changes LLM responses over 5 rounds.

---

### What Was Built
A simple prototype where:
1. You enter an initial prompt and receive a response from OpenAI's `gpt-4o-mini`.
2. You refine the prompt over 5 rounds.
3. The app compares outputs across rounds to highlight what changed.

---

### Key Findings & Outcomes

1. **Small changes make big structural shifts**  
   Minor wording tweaks (like asking for bullet points or setting word limits) significantly alter the response structure and length.

2. **Models aren't fully deterministic**  
   Running the exact same prompt multiple times often yields slightly different wording due to model randomness.

3. **Refinement improves formatting, not core facts**  
   Refining prompts makes answers clearer, cleaner, and better structured, but rarely changes the underlying factual answers.

4. **Cleaner prompts save tokens**  
   Cutting out fluff (like "please" or "could you") and using direct instructions saves context budget and API costs.

---

### Next Improvements
- Add semantic diffing to compare actual meaning rather than just text length.
- Build a side-by-side view to easily compare responses between rounds.
- Track token usage in real time.
