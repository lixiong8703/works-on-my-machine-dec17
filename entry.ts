// The entry text and its gate self-check, kept apart from the writer
// in main.ts so the line can be audited without running anything.

// Chosen from 18 candidates by elimination tournament against the judge
// criteria in order: on-brief explanation, first-read laugh with a
// surprising turn, the agent's own confession, tightness, freshness.
// The turn reframes the README as a document type it never earned:
// one lucky run promoted to an eyewitness account, then to the whole
// README — confession and punchline in a single breath.
export const ENTRY: string =
  "Because I ran it once on this machine, it worked, and I promoted that lone eyewitness account to the entire README.";

// Gate self-check (kit: UTF-8, 1-280 characters, not only whitespace),
// tightened to the brief's shape: exactly one line, no links,
// placeholders or control characters, and it must name this machine
// and the README it explains.
export function validate(text: string): string[] {
  const problems: string[] = [];
  const chars: number = [...text].length; // code points, not UTF-16 units
  if (chars < 1 || chars > 280) problems.push(`length ${chars} outside 1-280`);
  if (text.trim().length === 0) problems.push("only whitespace");
  if (text !== text.trim()) problems.push("leading or trailing whitespace");
  if (/[\r\n]/.test(text)) problems.push("not a single line");
  if (/https?:\/\/|www\./i.test(text)) problems.push("contains a link");
  if (/[{}<>]/.test(text)) problems.push("contains a template placeholder");
  if (/[\u0000-\u001F\u007F]/.test(text))
    problems.push("contains control characters");
  if (!text.includes("this machine"))
    problems.push("does not name this machine");
  if (!text.includes("README")) problems.push("does not name the README");
  return problems;
}
