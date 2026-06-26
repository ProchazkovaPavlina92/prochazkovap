export default function FinanceWebsite() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white font-sans">
      {/* HEADER */}
      <header className="px-6 py-4 lg:px-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xl font-bold">
            Pavlína <span className="text-[#D4A646]">Procházková</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-sm text-gray-300">
            <a href="tel:+420731720085" className="flex items-center gap-2 hover:text-[#D4A646] transition">
              <span className="text-[#D4A646]">📞</span>
              +420 731 720 085
            </a>

            <a href="mailto:pavlina.prochazkova.povi@kapitol.cz" className="flex items-center gap-2 hover:text-[#D4A646] transition">
              <span className="text-[#D4A646]">📩</span>
              pavlina.prochazkova.povi@kapitol.cz
            </a>

            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/share/1GL3Usibck/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-black/40 border border-[#D4A646]/20 rounded-full flex items-center justify-center text-[#D4A646] hover:bg-[#D4A646] hover:text-black transition"
                aria-label="Facebook"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              <a
                href="https://www.instagram.com/pavlina_prochazkova_?igsh=YTlkM3EzeG5pbzR5&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-black/40 border border-[#D4A646]/20 rounded-full flex items-center justify-center text-[#D4A646] hover:bg-[#D4A646] hover:text-black transition"
                aria-label="Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/pavlína-procházková-311103367?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-black/40 border border-[#D4A646]/20 rounded-full flex items-center justify-center text-[#D4A646] hover:bg-[#D4A646] hover:text-black transition"
                aria-label="LinkedIn"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden px-6 py-24 lg:px-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#D4A646]/10 to-transparent" />

        <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-[#D4A646] text-sm mb-4">
              Finance • Investice • Budoucnost
            </p>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
              Budujte svou
              <span className="text-[#D4A646]"> finanční svobodu</span>
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-xl">
              Pomáhám jednotlivcům, rodinám a firmám vytvořit dlouhodobý finanční plán,
              který přinese větší klid, jistotu a svobodu do budoucnosti.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-[#D4A646] text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition">
                Domluvit konzultaci
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-[#D4A646]/20 blur-3xl rounded-full" />
            <img
              src="/images/hero-portrait.png"
              alt="Pavlína Procházková - Finanční poradkyně"
              className="relative rounded-[32px] shadow-2xl border border-[#D4A646]/20"
            />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 py-20 lg:px-20 bg-[#111111]">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <p className="text-[#D4A646] uppercase tracking-[0.3em] text-sm mb-4">
            Služby
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold">
            Co společně vytvoříme
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            {
              title: 'Finanční plán',
              text: 'Strategie přizpůsobená Vašim cílům a možnostem.'
            },
            {
              title: 'Investice a spoření',
              text: 'Dlouhodobé budování majetku a finanční stability.'
            },
            {
              title: 'Ochrana příjmů',
              text: 'Zajištění klidu pro Vás i Vaši rodinu. Pojištění, které dává smysl.'
            },
            {
              title: 'Finanční svoboda',
              text: 'Plán pro budoucnost bez zbytečného stresu.'
            }
          ].map((item, index) => (
            <div
              key={index}
              className="bg-[#181818] border border-[#D4A646]/10 rounded-3xl p-8 hover:border-[#D4A646]/40 transition"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#D4A646]/10 flex items-center justify-center text-[#D4A646] text-2xl mb-6">
                ✦
              </div>

              <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="px-6 py-24 lg:px-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <img
            src="/images/about-consultation.png"
            alt="Pavlína Procházková - konzultace s klientem"
            className="rounded-[32px] shadow-xl"
          />

          <div>
            <p className="text-[#D4A646] uppercase tracking-[0.3em] text-sm mb-4">
              O mně
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
              Investování nemusí být složité.
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Věřím, že finanční plán by měl být jednoduchý, srozumitelný a hlavně funkční.
              Pomáhám lidem začít budovat budoucnost krok za krokem — bez stresu a chaosu.
            </p>

            <div className="space-y-4 text-gray-300">
              <div className="flex items-start gap-3">
                <span className="text-[#D4A646]">✔</span>
                Individuální přístup
              </div>

              <div className="flex items-start gap-3">
                <span className="text-[#D4A646]">✔</span>
                Dlouhodobá strategie
              </div>

              <div className="flex items-start gap-3">
                <span className="text-[#D4A646]">✔</span>
                Podpora na vaší cestě
              </div>

              <div className="flex items-start gap-3">
                <span className="text-[#D4A646]">✔</span>
                100% diskrétnost
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 lg:px-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT SIDE */}
          <div>
            <p className="uppercase tracking-[0.3em] text-[#D4A646] text-sm mb-4">
              Nezávazná konzultace
            </p>

            <h2 className="text-4xl lg:text-6xl font-bold leading-tight mb-8">
              Začněte budovat
              <span className="text-[#D4A646]"> svou finanční budoucnost.</span>
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-xl">
              Pomohu Vám vytvořit dlouhodobý finanční plán,
              který bude dávat smysl právě Vám.
              Bez tlaku. Bez chaosu. S jasnou strategií.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#D4A646]/10 flex items-center justify-center text-[#D4A646] text-xl">
                  ✓
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-1">
                    Individuální přístup
                  </h3>
                  <p className="text-gray-400">
                    Finanční plán přizpůsobený Vašim cílům.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#D4A646]/10 flex items-center justify-center text-[#D4A646] text-xl">
                  ✓
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-1">
                    Dlouhodobá strategie
                  </h3>
                  <p className="text-gray-400">
                    Budování stability, jistoty a finanční svobody.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#D4A646]/10 flex items-center justify-center text-[#D4A646] text-xl">
                  ✓
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-1">
                    Podpora na Vaší cestě
                  </h3>
                  <p className="text-gray-400">
                    Nejste na to sami.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FORM */}
          <div className="relative">
            <div className="absolute -inset-4 bg-[#D4A646]/10 blur-3xl rounded-full" />

            <div className="relative bg-[#121212] border border-[#D4A646]/10 rounded-[32px] p-8 lg:p-10 shadow-2xl">
              <div className="mb-8">
                <p className="text-[#D4A646] uppercase tracking-[0.3em] text-sm mb-3">
                  Kontaktujte mě
                </p>

                <h3 className="text-3xl font-bold mb-4">
                  Nezávazná konzultace zdarma
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  Vyplňte krátký formulář a ozvu se Vám.
                </p>
              </div>

              <form
                action="https://formspree.io/f/xlgvbewp"
                method="POST"
                className="space-y-6"
              >
                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Jméno a příjmení
                  </label>

                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-[#D4A646] transition"
                    placeholder="Vaše jméno"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-[#D4A646] transition"
                    placeholder="vas@email.cz"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Telefon
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-[#D4A646] transition"
                    placeholder="+420 123 456 789"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    S čím potřebujete pomoci?
                  </label>

                  <textarea
                    name="message"
                    rows={5}
                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-[#D4A646] transition"
                    placeholder="Například investování, finanční plán, rezerva, budoucnost rodiny..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#D4A646] text-black py-4 rounded-2xl font-semibold text-lg hover:scale-[1.02] transition duration-300 shadow-xl"
                >
                  Chci konzultaci zdarma
                </button>
              </form>

              {/* CONTACT */}
              <div className="mt-10 pt-8 border-t border-white/10 flex flex-col gap-4 text-gray-400">
                <div className="flex items-center gap-3">
                  <span className="text-[#D4A646]">📞</span>
                  +420 731 720 085
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[#D4A646]">📩</span>
                  pavlina.prochazkova.povi@kapitol.cz
                </div>

                <div className="flex gap-4 mt-4">
                  <a
                    href="https://www.facebook.com/share/1GL3Usibck/?mibextid=wwXIfr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-black/40 border border-[#D4A646]/20 rounded-full flex items-center justify-center text-[#D4A646] hover:bg-[#D4A646] hover:text-black transition"
                    aria-label="Facebook"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>

                  <a
                    href="https://www.instagram.com/pavlina_prochazkova_?igsh=YTlkM3EzeG5pbzR5&utm_source=qr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-black/40 border border-[#D4A646]/20 rounded-full flex items-center justify-center text-[#D4A646] hover:bg-[#D4A646] hover:text-black transition"
                    aria-label="Instagram"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/pavlína-procházková-311103367?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-black/40 border border-[#D4A646]/20 rounded-full flex items-center justify-center text-[#D4A646] hover:bg-[#D4A646] hover:text-black transition"
                    aria-label="LinkedIn"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-gray-500 text-sm">
        © 2026 Pavlína Procházková • Finanční poradenství
      </footer>
    </div>
  )
}
