"use client";

import { useEffect, useRef, useState } from "react";

// A shell command that copies itself on click. The "$ " prompt is decoration
// and is never copied.
export default function CopyCommand({ command }: { command: string }) {
  const text = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [copied, setCopied] = useState(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      // Clipboard blocked: select the command so it can be copied by hand.
      if (text.current) window.getSelection()?.selectAllChildren(text.current);
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy command: ${command}`}
        className="group inline-flex cursor-pointer items-baseline gap-x-3 py-2 text-left font-mono text-[0.8rem] text-muted hover:text-ink"
      >
        <span>
          <span aria-hidden="true" className="select-none text-accent">
            ${" "}
          </span>
          <code ref={text} className="select-text font-mono">
            {command}
          </code>
        </span>
        <span
          aria-hidden="true"
          className="font-sans underline decoration-rule underline-offset-3 group-hover:decoration-accent"
        >
          {copied ? "Copied" : "Copy"}
        </span>
      </button>
      <span role="status" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </>
  );
}
