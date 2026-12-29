import Image from "next/image";
import { CommissionButton } from "@/components/contact/CommissionButton";
import { InterestForm } from "@/components/commissions/InterestForm";
import { PaperSizes } from "@/components/commissions/PaperSizes";
import {
  COMMISSIONS_OPEN,
  INTEREST_FORM_ID,
  commissionPackages,
  commissionSteps,
} from "@/data/commissions";
import { images } from "@/data/images";

/** Jessica's sketchbook held up in front of the building she painted. */
const sketchbook = images.find((image) => image.id === "wroclaw-museum-sztuki");

export function CommissionsPage() {
  return (
    <div className="pt-16">
      <section className="overflow-x-clip pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="container-narrow grid items-center gap-12 md:grid-cols-[1.25fr_1fr] md:gap-20">
          <div>
            <h1 className="heading-display text-5xl text-foreground md:text-6xl">
              Have a place painted
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              A view from your trip, the front of your home or a whole journey on one map. I paint
              each one by hand in watercolour.
            </p>
            {!COMMISSIONS_OPEN && (
              <p className="font-hand mt-6 text-3xl text-accent-deep">Commissions open in March 2027</p>
            )}
            {(COMMISSIONS_OPEN || INTEREST_FORM_ID) && (
              <a
                href={COMMISSIONS_OPEN ? "#sizes" : "#tell-me"}
                className="mt-8 inline-flex min-h-11 items-center rounded-full bg-accent-deep px-7 py-3 text-note transition-colors hover:bg-foreground"
              >
                {COMMISSIONS_OPEN ? "See sizes and prices" : "Tell me what you'd like"}
              </a>
            )}
          </div>

          {sketchbook && (
            <figure className="paper-shadow relative mx-auto w-full max-w-[290px] rotate-2 bg-note p-3 pb-2">
              <div className="relative overflow-hidden" style={{ aspectRatio: "4 / 5" }}>
                <Image
                  src={sketchbook.url}
                  alt="A watercolour of a Wrocław building in a sketchbook, held up in front of the building itself"
                  fill
                  priority
                  sizes="290px"
                  className="object-cover object-bottom"
                />
              </div>
              <figcaption className="font-hand py-2 text-xl text-accent-deep">
                painting in Wrocław
              </figcaption>
              <span
                aria-hidden
                className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 bg-accent/45"
              />
            </figure>
          )}
        </div>
      </section>

      <section id="sizes" className="scroll-mt-16 border-y border-border bg-kraft/40 py-16 md:py-24">
        <div className="container-narrow">
          <h2 className="heading-display text-3xl text-foreground md:text-4xl">
            {COMMISSIONS_OPEN ? "Sizes and prices" : "What I can paint"}
          </h2>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">
            I paint on real paper and send you the finished painting as a file, ready to share, print
            or use as a wallpaper. The papers are drawn to scale, so you can compare them.
            {COMMISSIONS_OPEN &&
              " Prices start here and go up for very detailed places."}
          </p>

          <ul className="mt-12 grid gap-16 md:grid-cols-3 md:gap-10">
            {commissionPackages.map((item) => (
              <li key={item.kind} className="flex flex-col items-start">
                <PaperSizes kind={item.kind} />
                <h3 className="heading-display mt-8 text-2xl text-foreground md:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{item.note}</p>
                <ul className="mt-4 mb-6">
                  {item.prices.map((price) => (
                    <li key={price.size} className="font-hand text-2xl text-accent-deep">
                      {COMMISSIONS_OPEN ? `${price.size} from ${price.from}` : price.size}
                    </li>
                  ))}
                </ul>
                {COMMISSIONS_OPEN && (
                  <CommissionButton label={item.ask} subject={item.title} className="mt-auto" />
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-narrow">
          <h2 className="heading-display text-3xl text-foreground md:text-4xl">How it works</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {commissionSteps.map((step, i) => (
              <li key={step.title} className="border-t border-accent/40 pt-4">
                <h3 className="text-lg font-medium text-foreground">
                  {i + 1}. {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{step.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {!COMMISSIONS_OPEN && INTEREST_FORM_ID && (
        <section id="tell-me" className="scroll-mt-16 border-t border-border bg-note py-16 md:py-24">
          <div className="container-narrow grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
            <div>
              <h2 className="heading-display text-3xl text-foreground md:text-4xl">
                Tell me what you&rsquo;d like
              </h2>
              <p className="mt-4 max-w-sm leading-relaxed text-muted">
                I&rsquo;ll email you when commissions open in March, before I announce them. This
                isn&rsquo;t an order, and there&rsquo;s nothing to pay.
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                I&rsquo;ll only use your details to write to you about your painting. The form is
                run by Tally, which stores the answers in Europe.
              </p>
            </div>
            <div>
              <InterestForm formId={INTEREST_FORM_ID} />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
