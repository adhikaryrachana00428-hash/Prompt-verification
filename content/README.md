							***PROMPTED SELF VERIFICATION***

A small experimental system to study how iterative prompt refinement affects LLM responses across multiple controlled rounds (5, as of now).

⸻

** Overview **

This project explores whether changing prompts gradually leads to:

* more structured responses
* improved clarity
* different reasoning patterns
* or just model randomness

Instead of optimizing for “correct answers”, it focuses on behavioral changes in outputs across prompt iterations.

⸻

** Core Idea **

User provides an initial prompt, and the system:

1. Runs the prompt through an LLM (Round 1)
2. Allows user to refine the prompt for next round
3. Re-runs for up to 5 rounds
4. Compares how responses change over time
5. Generates a final analytical summary, along with tips to better prompt

⸻

** Architecture **

This project uses a secure split architecture:
	Frontend (React + Vite)
        |
	Backend (Node + Express)
        |
	OpenAI API
		⸻

** Features **

	* Multi-Round Prompt Testing

* Supports up to 5 iterative rounds
* Each round requires manual trigger

	** Response Comparison **

* Compares outputs between rounds
	* Detects:
    	* structural changes
    	* length variation
    	* identical outputs with different prompts

	** Prompt Refinement Loop **

* User refines prompt after each round
* System tracks evolution of phrasing

Final Analysis

* Summarizes all rounds
* Highlights:
    * number of changes
    * consistency patterns
    * prompt impact insights

⸻

** Tech Stack **

Frontend

* React (Vite)
* JavaScript
* Tailwind CSS 

Backend

* Node.js
* Express
* OpenAI API 


⸻

** Setup Instructions **

1. Install frontend dependencies via 

npm install
npm run dev

2. Setup backend via

cd server
npm install
node index.js

3. Add environment variable (backend only)

Create server/.env and paste this:

OPENAI_API_KEY= your_api_key_here

 **Make sure to drive it all inside ***prompt-self-verification/prompt-self-verificaton*****
 There are two folder named prompt-self-verification inside prompt-self-verification. We must 'npm run dev' in the inside folder.

** How It Works **

1. User enters a prompt
2. Frontend sends it to backend
3. Backend queries OpenAI securely
4. Response is returned to frontend
5. System tracks each iteration
6. Differences are analyzed after each round
7. Final summary is generated after 5 rounds

⸻

** Important Notes **

* Do NOT expose .env in GitHub
* Backend must run separately from frontend
* Not designed for production scaling (yet)
* Further serious fixes needed

⸻

** Purpose **

This project is not a chatbot or product.

It is a research prototype to understand:

how prompt changes influence LLM output behavior over time

⸻

** Future Improvements **

* semantic diff between responses (not just text comparison)
* token usage tracking per round
* visual comparison UI (side-by-side diff)
* exportable experiment reports (PDF/JSON)
* scoring system for prompt quality
* Better and stable environment.

⸻

** Insight **

Early observations suggest:

* small prompt changes can shift structure significantly
* models are not deterministic even with identical prompts
* refinement improves formatting more than factual accuracy

⸻

** Project Status **

Stable local prototype
Secure backend integrated
Ready for iteration & research expansion

