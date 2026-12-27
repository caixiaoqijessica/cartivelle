import Image from "next/image";
import { Postmark } from "@/components/ui/Postmark";
import type { PostcardSet } from "@/data/postcard-set";

/** How the four cards behind the front one are fanned out. */
const BEHIND = [
  "-translate-x-[7%] -translate-y-[13%] -rotate-[11deg]",
  "translate-x-[7%] -translate-y-[12%] rotate-[9deg]",
  "-translate-x-[4%] -translate-y-[6%] -rotate-[6deg]",
  "translate-x-[4%] -translate-y-[5%] rotate-[4deg]",
];

/** The written side of a postcard, with the opening date as its postmark. */
function PostcardBack() {
  return (
    <div className="flex h-full">
      <div className="flex w-1/2 flex-col justify-center border-r border-border pr-[5%]">
        <p className="font-hand text-[clamp(1.05rem,4.6vw,1.6rem)] leading-snug text-accent-deep">
          Five places in watercolour. Pick one, write something, send it to someone far away.
        </p>
      </div>
      <div className="relative flex w-1/2 flex-col justify-end gap-[13%] pb-[7%] pl-[5%]">
        <div className="absolute top-0 right-0 aspect-[4/5] w-[34%] border-2 border-dotted border-accent" />
        <Postmark
          top="CARTIVELLE"
          bottom="OPENING"
          line1="MAR"
          line2="2027"
          className="absolute top-[4%] right-[6%] w-[82%] -rotate-6 text-ink/70"
        />
        <span className="h-px bg-muted-light/60" />
        <span className="h-px bg-muted-light/60" />
        <span className="h-px w-2/3 bg-muted-light/60" />
      </div>
    </div>
  );
}

/** Five A6 cards in a loose fan. Shows the real pictures once there are some. */
export function PostcardFan({ images }: { images: PostcardSet["images"] }) {
  const front = images[0];

  return (
    <div className="relative mx-auto aspect-[148/105] w-[86%] max-w-xl md:w-[88%]">
      {BEHIND.map((position, i) => {
        const image = images[i + 1];
        return (
          <div
            key={position}
            className={`absolute inset-0 border border-border bg-note shadow-md ${position}`}
          >
            {image && (
              <Image src={image.url} alt={image.alt} fill sizes="(max-width: 768px) 86vw, 36rem" className="object-cover" />
            )}
          </div>
        );
      })}
      <div className="absolute inset-0 border border-border bg-note p-[5%] shadow-lg">
        {front ? (
          <Image src={front.url} alt={front.alt} fill sizes="(max-width: 768px) 86vw, 36rem" className="object-cover" />
        ) : (
          <PostcardBack />
        )}
      </div>
    </div>
  );
}
