import { cn } from "@/lib/utils";

/**
 * SectionHeading — consistent eyebrow + title + subtitle block used by
 * every landing page section, so vertical rhythm never drifts.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex max-w-2xl flex-col gap-4",
        align === "center" ? "mx-auto items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2 className="text-3xl font-semibold sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">{title}</h2>
      {description ? <p className="text-base leading-relaxed text-ink-500 sm:text-lg">{description}</p> : null}
    </div>
  );
}
