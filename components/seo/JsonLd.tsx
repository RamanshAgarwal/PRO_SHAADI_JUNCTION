/**
 * Trusted JSON-LD script renderer.
 * This is the ONLY place in the codebase where dangerouslySetInnerHTML is used,
 * exclusively for server-authored Schema.org structured data (never user input).
 * Escapes `<` to `\u003c` to prevent closing `</script>` sequences.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const safeJson = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}
