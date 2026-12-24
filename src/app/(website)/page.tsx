import Image from "next/image";

export default function HomePage() {
  return (
    <main className="grid min-h-dvh place-items-center p-6">
      <h1>
        <Image
          src="/logo/virelto-logo.svg"
          alt="VIRELTO Telecom Solutions"
          width={1332}
          height={360}
          preload
          unoptimized
          className="h-auto w-full max-w-md"
        />
      </h1>
    </main>
  );
}
