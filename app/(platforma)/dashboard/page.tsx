import Link from "next/link";

// Instrumentele platformei
const instrumente = [
  {
    icon: "🧠",
    titlu: "Neuronel AI",
    descriere: "Explicații și rezumate.",
  },
  {
    icon: "🎬",
    titlu: "Video AI",
    descriere: "Învață din videoclipuri.",
  },
  {
    icon: "🎯",
    titlu: "Flashcards",
    descriere: "Recapitulează inteligent.",
  },
];

export default function Dashboard() {
  return (
    <div>

      {/* Mesaj de bun venit */}
      <h1 className="text-3xl font-bold text-[#650021]">
        Bine ai revenit! 👋
      </h1>

      <p className="mt-2 text-gray-500">
        Ce învățăm astăzi?
      </p>

      {/* Secțiunea principală */}
      <section className="mt-6 flex items-center justify-between gap-6 rounded-2xl bg-[#762342] p-8 text-white">

        <div>
          <h2 className="text-3xl font-bold">
            Activează-ți neuronii!
          </h2>

          <p className="mt-3 text-[#F3DFE7]">
            Organizează-ți cursurile și învață în ritmul tău,
            cu NeurON.
          </p>

          <Link
            href="/biblioteca"
            className="mt-6 inline-block rounded-lg bg-[#D4AF37] px-5 py-3 font-semibold text-[#650021] transition-colors hover:bg-[#F0D98D]"
          >
            Deschide biblioteca →
          </Link>
        </div>

        <div className="hidden md:flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-white/10 text-7xl">
          🧠
        </div>

      </section>

      {/* Continuă studiul */}
      <section className="mt-8">

        <h2 className="text-xl font-bold text-[#650021]">
          Continuă studiul
        </h2>

        <div className="mt-4 flex flex-wrap items-center gap-4 rounded-2xl border border-[#EFDEE5] bg-white p-6">

          <div className="rounded-xl bg-[#FAEEF2] p-4 text-3xl">
            📚
          </div>

          <div className="flex-1">
            <h3 className="font-bold">
              Primul tău curs te așteaptă
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Începe prin a vizita biblioteca ta.
            </p>
          </div>

          <Link
            href="/biblioteca"
            className="font-semibold text-[#890034] hover:underline"
          >
            Mergi la bibliotecă →
          </Link>

        </div>

      </section>

      {/* Instrumentele de studiu */}
      <section className="mt-8">

        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-[#650021]">
            Instrumente de studiu
          </h2>

          <span className="text-sm text-gray-500">
            În dezvoltare
          </span>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">

          {instrumente.map((instrument) => (
            <article
              key={instrument.titlu}
              className="rounded-2xl border border-[#EFDEE5] bg-white p-5 transition-shadow hover:shadow-md"
            >

              <div className="mb-4 inline-block rounded-xl bg-[#FAEEF2] p-3 text-2xl">
                {instrument.icon}
              </div>

              <h3 className="font-bold text-[#650021]">
                {instrument.titlu}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {instrument.descriere}
              </p>

            </article>
          ))}

        </div>

      </section>

    </div>
  );
}