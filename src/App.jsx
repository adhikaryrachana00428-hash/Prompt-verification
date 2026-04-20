import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [rounds, setRounds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [finalSummary, setFinalSummary] = useState("");

  const MAX_ROUNDS = 5;

  // API CALL (NOW THROUGH BACKEND) 
  const callLLM = async (prompt) => {
    try {
      const res = await fetch("http://localhost:5000/api/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();
      return data.result || "No response";
    } catch (err) {
      return "Server error or backend not running";
    }
  };

  //RUN ROUND 
  const handleRunRound = async () => {
    if (loading) return;
    if (rounds.length >= MAX_ROUNDS) return;

    let promptToUse = input;

    if (rounds.length > 0) {
      const last = rounds[rounds.length - 1];
      if (!last.refinedPrompt?.trim()) return;
      promptToUse = last.refinedPrompt;
    } else {
      if (!input.trim()) return;
    }

    setLoading(true);

    const response = await callLLM(promptToUse);

    const newRound = {
      id: rounds.length + 1,
      prompt: promptToUse,
      response,
      refinedPrompt: "",
      diff: "",
    };

    setRounds((prev) => [...prev, newRound]);
    setInput("");
    setLoading(false);
  };

  // REFINE PROMPT 
  const handleRefineChange = (id, value) => {
    setRounds((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, refinedPrompt: value } : r
      )
    );
  };

  //COMPARE 
  const handleCompare = (index) => {
    if (index === 0) return;

    const prev = rounds[index - 1];
    const curr = rounds[index];

    let diff = "";

    if (prev.response === curr.response) {
      diff = "No meaningful difference. Outputs are identical.";
    } else {
      diff = "Observed Changes:\n\n";

      if (prev.prompt !== curr.prompt) {
        diff += `Prompt changed:\n- "${prev.prompt}" → "${curr.prompt}"\n\n`;
      } else {
        diff += "- Same prompt, different output (model variance)\n\n";
      }

      if (prev.response.length !== curr.response.length) {
        diff += "- Response length changed\n";
      }

      diff += "\nInterpretation: Output variation caused by prompt refinement or model randomness.";
    }

    setRounds((prev) =>
      prev.map((r, i) =>
        i === index ? { ...r, diff } : r
      )
    );
  };

  //FINAL SUMMARY 
  const handleFinalSummary = () => {
    let summary = "Experiment Summary:\n\n";

    let changes = 0;
    let same = 0;

    for (let i = 1; i < rounds.length; i++) {
      const prev = rounds[i - 1];
      const curr = rounds[i];

      summary += `Round ${i} → ${i + 1}:\n`;

      if (prev.response === curr.response) {
        summary += "- No change in output\n";
        same++;
      } else {
        summary += "- Output changed\n";
        changes++;
      }

      summary += "\n";
    }

    summary += "\nKey Insight:\n";
    summary += `- Changed outputs: ${changes}\n`;
    summary += `- Same outputs: ${same}\n`;
    summary += "\nPrompt refinement affects structure, clarity, and variability of responses.";

    setFinalSummary(summary);
  };

  //UI 
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
      <div className="max-w-3xl mx-auto">

        {/* HEADER */}
        <h1 className="text-3xl font-semibold mb-2">
          Prompted Self-Verification
        </h1>
        <p className="text-zinc-400 mb-6">
          Analyze how prompt changes affect LLM responses
        </p>

        {/* INPUT */}
        {rounds.length === 0 && (
          <div className="mb-6">
            <textarea
              className="w-full p-3 bg-zinc-900 border border-zinc-800 rounded"
              rows="3"
              placeholder="Enter your prompt..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              onClick={handleRunRound}
              disabled={loading || !input.trim()}
              className="mt-3 px-4 py-2 bg-white text-black rounded"
            >
              {loading ? "Running..." : "Run Round 1"}
            </button>
          </div>
        )}

        {/* ROUNDS */}
        <div className="space-y-5">
          {rounds.map((r, i) => (
            <div key={r.id} className="p-4 bg-zinc-900 border border-zinc-800 rounded">

              <h2 className="font-medium mb-2">Round {r.id}</h2>

              <div className="text-sm text-zinc-400 mb-2">
                Prompt: {r.prompt}
              </div>

              <div className="text-sm whitespace-pre-wrap mb-3">
                {r.response}
              </div>

              {i > 0 && (
                <button
                  onClick={() => handleCompare(i)}
                  className="text-sm underline text-zinc-400"
                >
                  What's different this time?
                </button>
              )}

              {r.diff && (
                <div className="mt-2 text-sm text-zinc-300 whitespace-pre-wrap">
                  {r.diff}
                </div>
              )}

              {i === rounds.length - 1 && rounds.length < MAX_ROUNDS && (
                <div className="mt-3">
                  <textarea
                    className="w-full p-2 bg-zinc-950 border border-zinc-800 rounded"
                    rows="2"
                    placeholder="Refine prompt..."
                    value={r.refinedPrompt}
                    onChange={(e) =>
                      handleRefineChange(r.id, e.target.value)
                    }
                  />

                  <button
                    onClick={handleRunRound}
                    disabled={!r.refinedPrompt?.trim()}
                    className="mt-2 px-3 py-1 bg-white text-black rounded"
                  >
                    Run Next Round
                  </button>
                </div>
              )}

            </div>
          ))}
        </div>

        {/* FINAL */}
        {rounds.length === MAX_ROUNDS && (
          <div className="mt-6 p-4 bg-zinc-900 border border-zinc-800 rounded">
            <button
              onClick={handleFinalSummary}
              className="px-4 py-2 bg-white text-black rounded mb-3"
            >
              Generate Final Summary
            </button>

            {finalSummary && (
              <pre className="text-sm whitespace-pre-wrap">
                {finalSummary}
              </pre>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

export default App;