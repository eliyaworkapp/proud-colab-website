export function EmphasisText({
  before,
  emphasis,
  after,
  className,
}: {
  before: string;
  emphasis: string;
  after: string;
  className?: string;
}) {
  return (
    <>
      {before}
      <span className={className}>{emphasis}</span>
      {after}
    </>
  );
}

export function HeroEmphasisText({
  remainder,
  emphasis,
}: {
  remainder: string;
  emphasis: string;
}) {
  const parts = remainder.split(emphasis);

  if (parts.length === 1) {
    return <span>{remainder}</span>;
  }

  return (
    <>
      {parts.map((part, index) => (
        <span key={index}>
          {part}
          {index < parts.length - 1 ? (
            <em className="not-italic text-proud-sage">{emphasis}</em>
          ) : null}
        </span>
      ))}
    </>
  );
}
