/** A heading whose words rise into view. The words stay ordinary text for search engines and screen readers. */
export function Rise({ children, as: Tag = "h2", id, className }: { children: string; as?: "h1" | "h2" | "p"; id?: string; className?: string }) {
  return <Tag id={id} className={className} data-rise="">{children.split(" ").flatMap((w, i) => [i ? " " : "", <span className="w" key={i}><span style={{ "--i": i } as React.CSSProperties}>{w}</span></span>])}</Tag>;
}

/** A paragraph that darkens word by word as it is read down the page. */
export function Fill({ children }: { children: string }) {
  return <p className="fill" data-fill="">{children.split(" ").flatMap((w, i) => [i ? " " : "", <span key={i}>{w}</span>])}</p>;
}
