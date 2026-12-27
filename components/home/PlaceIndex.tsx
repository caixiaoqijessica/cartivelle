import type { CityPreview } from "@/lib/types";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** What a place has of its own so far, if anything. */
function contents({ city, photos, watercolor }: CityPreview): string {
  return [city.journal && "journal", photos.length > 0 && "photos", watercolor && "paintings"]
    .filter(Boolean)
    .join(", ");
}

/** Every place by country, like the index at the back of an atlas. */
export function PlaceIndex({ previews }: { previews: CityPreview[] }) {
  const byCountry = new Map<string, CityPreview[]>();
  for (const preview of previews) {
    const { country } = preview.city;
    byCountry.set(country, [...(byCountry.get(country) ?? []), preview]);
  }
  const countries = [...byCountry].sort(([a], [b]) => a.localeCompare(b, "en"));

  return (
    <section id="places" className="scroll-mt-16 py-16 md:py-24">
      <div className="container-narrow">
        <SectionHeading title="Index of places" />

        <div className="gap-x-12 sm:columns-2 lg:columns-3">
          {countries.map(([country, places]) => (
            <div key={country} className="mb-9 break-inside-avoid">
              <h3 className="font-hand text-2xl text-accent-deep">{country}</h3>
              <ul className="mt-1">
                {[...places]
                  .sort((a, b) => a.city.name.localeCompare(b.city.name, "en"))
                  .map((preview) => {
                    const has = contents(preview);
                    return (
                      <li key={preview.city.slug}>
                        <TransitionLink
                          slug={preview.city.slug}
                          label={preview.city.name}
                          className="group flex min-h-11 items-baseline gap-2 py-1.5"
                        >
                          <span className="heading-display text-2xl text-foreground underline decoration-transparent decoration-1 underline-offset-4 transition-colors group-hover:decoration-accent">
                            {preview.city.name}
                          </span>
                          {has && (
                            <>
                              <span aria-hidden className="flex-1 border-b border-dotted border-muted-light" />
                              <span className="text-sm text-muted">{has}</span>
                            </>
                          )}
                        </TransitionLink>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
