import { useEffect, useState } from "react";

const starterCode = {
  cpp: `#include <iostream>
using namespace std;

int main() {
    // Write your solution here

    return 0;
}`,
  python: `# Write your solution here

def solve():
    pass

if __name__ == "__main__":
    solve()`,
  java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        // Write your solution here
    }
}`,
};

function getExampleValue(example, key) {
  if (!example) return "";
  if (typeof example === "string") return example;
  return example[key] ?? "";
}

export default function Workspace({ problem, onBack }) {
  const [language, setLanguage] = useState("cpp");
  const [code, setCode] = useState(starterCode.cpp);
  const [result, setResult] = useState(null);

  useEffect(() => {
    setCode(starterCode[language]);
    setResult(null);
  }, [language, problem?.id]);

  const exampleInput = getExampleValue(problem?.example, "input");
  const exampleOutput = getExampleValue(problem?.example, "output");

  function handleRun() {
    setResult({
      title: "Demo run",
      message:
        "Code execution abhi connect nahi hai. Ye sample output problem ke example se dikhaya gaya hai; tumhara code execute nahi hua.",
      output: exampleOutput || "No sample output available.",
    });
  }

  function handleSubmit() {
    setResult({
      title: "Submission unavailable",
      message:
        "Submit checker abhi connect nahi hai. Backend/compiler connect hone ke baad hi solution evaluate hoga.",
      output: "",
    });
  }

  if (!problem) {
    return (
      <main className="workspace-page">
        <div className="workspace-empty">
          <h2>No problem selected</h2>
          <p>Problems page se koi problem select karo.</p>
          <button className="workspace-secondary-btn" onClick={onBack}>
            Back to Problems
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="workspace-page">
      <header className="workspace-topbar">
        <button className="workspace-back-btn" onClick={onBack}>
          ← Problems
        </button>

        <div className="workspace-topbar-title">
          <span>Workspace</span>
          <strong>{problem.title}</strong>
        </div>

        <span className="workspace-language-label">
          {language.toUpperCase()}
        </span>
      </header>

      <div className="workspace-layout">
        <section className="workspace-problem-panel">
          <div className="workspace-problem-heading">
            <span className="workspace-kicker">PROBLEM</span>
            <h1>{problem.title}</h1>

            <div className="workspace-problem-meta">
              <span
                className={`workspace-difficulty ${String(
                  problem.difficulty || "Easy"
                ).toLowerCase()}`}
              >
                {problem.difficulty || "Easy"}
              </span>

              {problem.topic && <span>{problem.topic}</span>}
              {problem.acceptance && <span>{problem.acceptance}</span>}
            </div>
          </div>

          <div className="workspace-description">
            <h3>Description</h3>
            <p>{problem.description || "No description available."}</p>
          </div>

          {problem.input && (
            <div className="workspace-description">
              <h3>Input</h3>
              <p>{problem.input}</p>
            </div>
          )}

          {problem.output && (
            <div className="workspace-description">
              <h3>Output</h3>
              <p>{problem.output}</p>
            </div>
          )}

          <div className="workspace-example">
            <h3>Example</h3>

            <div className="workspace-example-block">
              <span>Input</span>
              <pre>{exampleInput || "No sample input available."}</pre>
            </div>

            <div className="workspace-example-block">
              <span>Output</span>
              <pre>{exampleOutput || "No sample output available."}</pre>
            </div>
          </div>
        </section>

        <section className="workspace-editor-panel">
          <div className="workspace-editor-toolbar">
            <label htmlFor="workspace-language">Language</label>

            <select
              id="workspace-language"
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
            >
              <option value="cpp">C++</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
            </select>
          </div>

          <div className="workspace-editor-title">
            <span>Code Editor</span>
            <span>
              {language === "cpp"
                ? "main.cpp"
                : language === "python"
                ? "main.py"
                : "Main.java"}
            </span>
          </div>

          <textarea
            className="workspace-code-editor"
            spellCheck="false"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            aria-label="Code editor"
          />

          <div className="workspace-editor-actions">
            <button className="workspace-run-btn" onClick={handleRun}>
              ▶ Run
            </button>

            <button
              className="workspace-submit-btn"
              onClick={handleSubmit}
            >
              Submit
            </button>
          </div>

          <div className="workspace-testcase">
            <div className="workspace-testcase-heading">
              <h3>Sample Test Case</h3>
              <span>Example 1</span>
            </div>

            <label>Input</label>
            <pre>{exampleInput || "No sample input available."}</pre>
          </div>

          {result && (
            <div className="workspace-result">
              <div className="workspace-result-heading">
                <h3>{result.title}</h3>
                <span>Demo</span>
              </div>

              <p>{result.message}</p>

              {result.output && (
                <>
                  <label>Sample output</label>
                  <pre>{result.output}</pre>
                </>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}