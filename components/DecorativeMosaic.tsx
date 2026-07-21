import Image from "next/image";

export function DecorativeMosaic() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
    >
      {/* Light theme mosaics */}
      <Image
        src="/hero-left-light.png"
        alt=""
        width={537}
        height={797}
        priority
        className="absolute left-0 top-1/2 w-[min(34vw,460px)] max-w-none -translate-y-1/2 select-none dark:hidden"
      />
      <Image
        src="/hero-right-light.png"
        alt=""
        width={537}
        height={759}
        priority
        className="absolute right-0 top-1/2 w-[min(34vw,460px)] max-w-none -translate-y-1/2 select-none dark:hidden"
      />

      {/* Dark theme mosaics (official assets) */}
      <Image
        src="/hero-left.png"
        alt=""
        width={537}
        height={797}
        priority
        className="absolute left-0 top-1/2 hidden w-[min(34vw,460px)] max-w-none -translate-y-1/2 select-none dark:block"
      />
      <Image
        src="/hero-right.png"
        alt=""
        width={537}
        height={759}
        priority
        className="absolute right-0 top-1/2 hidden w-[min(34vw,460px)] max-w-none -translate-y-1/2 select-none dark:block"
      />
    </div>
  );
}
