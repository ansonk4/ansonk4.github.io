type QuoteProps = {
  position: "top" | "bottom";
};

export function Quote({ position }: QuoteProps) {
  return (
    <figure className={`playground-quote quote-${position}`}>
      <blockquote>
        <p>Do not go gentle into that good night.</p>
      </blockquote>
      <figcaption>Dylan Thomas</figcaption>
    </figure>
  );
}
