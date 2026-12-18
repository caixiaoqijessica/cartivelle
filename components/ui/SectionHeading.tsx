import { cn } from "@/lib/utils";
import { WavyUnderline } from "@/components/ui/WavyUnderline";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  title,
  subtitle,
  className,
  align = "left",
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
        <p className="font-hand mb-1 -rotate-1 text-xl text-accent-deep md:text-2xl">
          {subtitle}
        </p>
      )}
      <h2
        className={cn(
          "heading-display inline-block text-3xl text-foreground md:text-4xl lg:text-5xl"
        )}
      >
        {title}
        <WavyUnderline draw className="mt-1" />
      </h2>
    </div>
  );
}
