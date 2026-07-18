"use client";

import { useState } from "react";

const prompts = [
  "Which treatment should I ask about?",
  "How do consultations work?",
  "What financing options may be available?",
];

export function AIConcierge() {
  const [open, setOpen] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);

  return (
    <div className="ai-concierge">
      {open && (
        <aside className="ai-panel" aria-label="AI concierge demonstration panel">
          <div className="ai-panel-header">
            <div>
              <strong>AI Concierge Demo</strong>
              <small>No live AI integration is connected.</small>
            </div>
            <button
              type="button"
              aria-label="Close AI concierge demo"
              onClick={() => setOpen(false)}
            >
              X
            </button>
          </div>
          <p>
            In a live Backend Brilliance system, this panel could answer common
            questions, guide treatment interest, and route consultation leads.
          </p>
          <div className="prompt-list" aria-label="Suggested demo prompts">
            {prompts.map((prompt) => (
              <button
                type="button"
                key={prompt}
                onClick={() => setSelectedPrompt(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>
          {selectedPrompt && (
            <p className="demo-response" role="status">
              Demo response for &quot;{selectedPrompt}&quot;: a live build would
              return clinic-approved guidance and invite the visitor to request a
              consultation.
            </p>
          )}
        </aside>
      )}
      <button
        className="ai-trigger"
        type="button"
        aria-expanded={open}
        aria-label="Open AI concierge demonstration"
        onClick={() => setOpen((current) => !current)}
      >
        AI Concierge
        <span>Demo</span>
      </button>
    </div>
  );
}
