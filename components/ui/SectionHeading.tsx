import { cn } from "@/lib/utils";
import { WavyUnderline } from "@/components/ui/WavyUnderline";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
  /** `ink` for headings on the dark chapter. */
  tone?: "paper" | "ink";
}

export function SectionHeading({
  title,
  subtitle,
  className,
  align = "left",
  tone = "paper",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" && "text-center",
        className
      )}
    >
      {subtitle && (
        <p
          className={cn(
            "font-hand mb-1 -rotate-1 text-xl md:text-2xl",
            tone === "ink" ? "text-accent-light" : "text-accent-deep"
          )}
        >
          {subtitle}
        </p>
      )}
      <h2
        className={cn(
          "heading-display inline-block text-3xl md:text-4xl lg:text-5xl",
          tone === "ink" ? "text-chalk" : "text-foreground"
        )}
      >
        {title}
        <WavyUnderline draw className="mt-1" />
      </h2>
    </div>
  );
}
