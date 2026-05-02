export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-sm font-medium text-muted">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold leading-tight text-foreground md:text-5xl">
          {title}
        </h2>
      </div>
      <p className="max-w-md text-base leading-7 text-muted">{description}</p>
    </div>
  );
}
