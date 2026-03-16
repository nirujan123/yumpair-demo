export default function YumPairLandingPage() {
  const popularPairs = [
    { name: "Strawberries + Balsamic", votes: 482 },
    { name: "Peanut butter + Banana", votes: 365 },
    { name: "Tomato + Basil", votes: 541 },
    { name: "Apple + Cheddar", votes: 219 },
  ];

  return (
    <div className="min-h-screen bg-[#f7f6f3] text-[#6f5634]">
      <header className="w-full px-10 py-8 md:px-20 lg:px-32">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="text-2xl font-semibold tracking-wide">YumPair Demo</div>

          <nav className="flex items-center gap-8 text-xl text-[#c6ab62]">
            <a href="#" className="transition hover:opacity-80">
              Home
            </a>
            <a href="#" className="transition hover:opacity-80">
              Make a YumPair
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="px-10 pb-24 pt-10 md:px-20 lg:px-32 lg:pb-36 lg:pt-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2">
            <div />

            <div className="max-w-3xl justify-self-start lg:justify-self-end">
              <h1 className="max-w-2xl text-6xl font-extrabold leading-[0.96] tracking-tight text-[#6a4b33] md:text-7xl">
                Discover delicious
                <br />
                ingredient pairings
              </h1>

              <p className="mt-10 max-w-2xl text-2xl leading-relaxed text-[#c8ad62]">
                Pick two ingredients to create a pairing, vote it up or down, and explore what the
                community finds most yummy.
              </p>

              <div className="mt-12 flex flex-wrap items-center gap-10">
                <button className="rounded-xl bg-[#16e2e2] px-10 py-5 text-2xl font-bold text-white shadow-sm transition hover:scale-[1.01] hover:opacity-95">
                  Make a YumPair
                </button>
                <button className="text-2xl text-[#bfbab3] transition hover:text-[#9e978d]">
                  Browse pairings
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="px-10 py-16 md:px-20 lg:px-32 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-center text-5xl font-extrabold tracking-tight text-[#715433]">
              Popular pairs
            </h2>

            <div className="mt-20 grid grid-cols-1 gap-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-16">
              {popularPairs.map((pair) => (
                <div key={pair.name} className="min-h-[90px]">
                  <div className="text-3xl font-medium leading-snug text-[#79737b]">
                    {pair.name}
                  </div>
                  <div className="mt-2 text-xl text-[#d7d4cf]">{pair.votes} votes</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-10 pb-20 pt-24 md:px-20 lg:px-32 lg:pb-28 lg:pt-28">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-16 lg:grid-cols-2 lg:gap-24">
            <div className="max-w-3xl">
              <h2 className="text-5xl font-extrabold tracking-tight text-[#6c5235]">
                What is YumPair?
              </h2>
              <p className="mt-8 text-2xl leading-relaxed text-[#c9b083]">
                YumPair is a simple, social way to discover unexpected flavor matches. Create
                pairings like “strawberries + balsamic”, see how others react, and find trending
                combos powered by community votes and a tasty ranking algorithm.
              </p>
            </div>

            <div className="pt-6 lg:pt-10">
              <h3 className="text-4xl font-medium text-[#8e742c]">
                Ready to craft your next YumPair?
              </h3>
              <button className="mt-8 w-full rounded-xl bg-[#16e2e2] px-8 py-6 text-2xl font-bold text-white shadow-sm transition hover:scale-[1.01] hover:opacity-95">
                Start pairing
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}