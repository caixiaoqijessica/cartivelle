"use client";

import { cn } from "@/lib/utils";

interface GalleryFiltersProps {
  cities: { slug: string; name: string }[];
  years: number[];
  selectedCity: string | null;
  selectedYear: number | null;
  onCityChange: (slug: string | null) => void;
  onYearChange: (year: number | null) => void;
}

export function GalleryFilters({
  cities,
  years,
  selectedCity,
  selectedYear,
  onCityChange,
  onYearChange,
}: GalleryFiltersProps) {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-3 text-xs tracking-widest text-muted uppercase">
          City
        </p>
        <div className="flex flex-wrap gap-2">
          <FilterPill
            label="All"
            active={selectedCity === null}
            onClick={() => onCityChange(null)}
          />
          {cities.map((city) => (
            <FilterPill
              key={city.slug}
              label={city.name}
              active={selectedCity === city.slug}
              onClick={() => onCityChange(city.slug)}
            />
          ))}
        </div>
      </div>

      {years.length > 1 && (
        <div>
          <p className="mb-3 text-xs tracking-widest text-muted uppercase">
            Year
          </p>
          <div className="flex flex-wrap gap-2">
            <FilterPill
              label="All"
              active={selectedYear === null}
              onClick={() => onYearChange(null)}
            />
            {years.map((year) => (
              <FilterPill
                key={year}
                label={String(year)}
                active={selectedYear === year}
                onClick={() => onYearChange(year)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function FilterPill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-1.5 text-sm tracking-wide transition-all duration-300",
        active
          ? "border-accent bg-accent/10 text-foreground"
          : "border-border text-muted hover:border-accent/40 hover:text-foreground"
      )}
    >
      {label}
    </button>
  );
}
