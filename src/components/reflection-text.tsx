export function ReflectionText({ text }: { text: string }) {
  // Render only bold spans. All other input stays plain React text.
  return text.split(/(\*\*[\s\S]+?\*\*)/g).map((part, index) =>
    index % 2 ? <strong className="font-bold" key={index}>{part.slice(2, -2)}</strong> : part
  );
}
