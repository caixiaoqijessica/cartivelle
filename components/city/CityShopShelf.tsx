import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/cart";
import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { Reveal } from "@/components/motion/Reveal";

interface CityShopShelfProps {
  cityName: string;
  products: Product[];
}

/** Postcards and prints painted in this city, so a story can lead to a sale. Renders nothing when there are none. */
export function CityShopShelf({ cityName, products }: CityShopShelfProps) {
  if (products.length === 0) return null;

  return (
    <section aria-labelledby="city-shop-heading" className="pt-4 pb-12 md:pb-16">
      <div className="container-narrow">
        <Reveal variant="rise">
          <p className="font-hand -rotate-1 text-2xl text-accent-deep">from this place</p>
          <h2
            id="city-shop-heading"
            className="heading-display mt-1 text-4xl text-foreground md:text-5xl"
          >
            Take {cityName} home
          </h2>
        </Reveal>

        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <li key={product.id}>
              <Reveal variant="tilt" dir={i % 2 === 0 ? -1 : 1} delay={i * 0.08}>
                <article className="flex h-full flex-col border border-border bg-note p-3 pb-5 shadow-sm">
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 px-1 pt-4">
                    <p className="label-mono text-muted">{product.category}</p>
                    <h3 className="heading-display text-2xl text-foreground">{product.name}</h3>
                    <div className="mt-auto flex items-center justify-between gap-4 pt-2">
                      <p className="text-sm font-medium tracking-wide text-foreground">
                        {formatPrice(product.price)}
                      </p>
                      <AddToCartButton productId={product.id} />
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Link
          href="/shop"
          className="font-hand mt-8 inline-block text-xl text-muted transition-colors hover:text-accent"
        >
          See the whole shop &rarr;
        </Link>
      </div>
    </section>
  );
}
