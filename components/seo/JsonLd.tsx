import type { Graph } from 'schema-dts';

const LINE_SEPARATORS = new RegExp('[\\u2028\\u2029]', 'g');

/** Serialise JSON-LD so it can never close the script tag early. */
export function serializeJsonLd(data: Graph): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(LINE_SEPARATORS, (ch) => `\\u${ch.charCodeAt(0).toString(16)}`);
}

export function JsonLd({ data }: { data: Graph }) {
  // Built only from our own typed data; escaped above.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
