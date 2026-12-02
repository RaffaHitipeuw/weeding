import { useEffect, useRef, useState } from 'react';
import bgUtama from './assets/bgutama.png';
import secondBg from './assets/secondbackground.png';
import kiriImg from './assets/kiri.png';
import kananImg from './assets/kanan.png';
import gapBg from './assets/gap.png';
import bgBride from './assets/bgbride.png';
import bungaImg from './assets/bunga.png';

function App() {
  const secondSectionRef = useRef(null);
  const quoteSectionRef = useRef(null);
  const brideSectionRef = useRef(null);
  const groomSectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isQuoteVisible, setIsQuoteVisible] = useState(false);
  const [isBrideVisible, setIsBrideVisible] = useState(false);
  const [isGroomVisible, setIsGroomVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === secondSectionRef.current && entry.isIntersecting) {
            setIsVisible(true);
          }
          if (entry.target === quoteSectionRef.current && entry.isIntersecting) {
            setIsQuoteVisible(true);
          }
          if (entry.target === brideSectionRef.current && entry.isIntersecting) {
            setIsBrideVisible(true);
          }
          if (entry.target === groomSectionRef.current && entry.isIntersecting) {
            setIsGroomVisible(true);
          }
        });
      },
      { threshold: 0.25 }
    );

    if (secondSectionRef.current) observer.observe(secondSectionRef.current);
    if (quoteSectionRef.current) observer.observe(quoteSectionRef.current);
    if (brideSectionRef.current) observer.observe(brideSectionRef.current);
    if (groomSectionRef.current) observer.observe(groomSectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative">
      <section
        className="hero-section sticky top-0 z-0"
        style={{ backgroundImage: `url(${bgUtama})` }}
      >
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            xmlns="http://w3.org"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-8 h-8 text-blue-100/80"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3"
            />
          </svg>
        </div>
      </section>

      <section
        ref={secondSectionRef}
        className="hero-section relative z-10 overflow-hidden shadow-2xl flex-col items-center justify-between py-60 px-4"
        style={{ backgroundImage: `url(${secondBg})` }}
      >
        <img
          src={kiriImg}
          alt=""
          style={{ transitionDelay: '200ms' }}
          className={`slide-left ${isVisible ? 'show' : ''} pointer-events-none select-none absolute top-0 left-0 h-full w-auto object-contain z-20`}
        />

        <img
          src={kananImg}
          alt=""
          style={{ transitionDelay: '200ms' }}
          className={`slide-right ${isVisible ? 'show' : ''} pointer-events-none select-none absolute top-0 right-0 h-full w-auto object-contain z-20`}
        />

        <p
          style={{ transitionDelay: '150ms' }}
          className={`reveal ${isVisible ? 'show' : ''} relative z-10 font-amiri text-xs sm:text-sm tracking-[0.2em] text-[#4a6484] mt-30 mb-10 text-center uppercase leading-relaxed`}
        >
          WELCOME TO
          <br />
          THE WEDDING OF
        </p>

        <div className="font-aston flex flex-col items-center w-full max-w-xs select-none my-auto">
          <span
            style={{ transitionDelay: '350ms' }}
            className={`reveal ${isVisible ? 'show' : ''} relative z-10 self-start text-6xl sm:text-7xl text-[#6e8bb0] leading-none`}
          >
            Fahmi
          </span>
          <span
            style={{ transitionDelay: '550ms' }}
            className={`reveal ${isVisible ? 'show' : ''} relative z-10 text-3xl sm:text-4xl text-[#4a6484] my-2`}
          >
            &amp;
          </span>
          <span
            style={{ transitionDelay: '750ms' }}
            className={`reveal ${isVisible ? 'show' : ''} relative z-30 self-end text-6xl sm:text-7xl text-[#2b4263] leading-none`}
          >
            Indah
          </span>
        </div>

        <div
          style={{ transitionDelay: '950ms' }}
          className={`reveal ${isVisible ? 'show' : ''} relative z-10 font-amiri flex flex-col w-full max-w-xs text-[#2b4263] text-sm sm:text-base leading-snug`}
        >
          <span className="ml-30 font-bold">
            Ahad, 27 Desember 2026
          </span>
          <span className="ml-10 mt-1 text-[#4a6484]">
            Masjid Jami&apos; At-Taqwa Paciran
          </span>
        </div>
      </section>

      <section
        ref={quoteSectionRef}
        className="relative z-30 w-full bg-cover bg-center bg-no-repeat text-white py-6 px-4 flex flex-col items-center justify-center text-center overflow-hidden"
        style={{ backgroundImage: `url(${gapBg})` }}
      >
        <h2
          style={{ transitionDelay: '150ms' }}
          className={`reveal ${isQuoteVisible ? 'show' : ''} font-aston text-[28px] mt-2.5 sm:text-6xl leading-none -rotate-2 mb-3 drop-shadow-sm whitespace-nowrap`}
        >
          We Found Love
        </h2>

        <p
          style={{ transitionDelay: '350ms' }}
          className={`reveal ${isQuoteVisible ? 'show' : ''} font-bodoni text-[10px] sm:text-xs max-w-[310px] sm:max-w-sm leading-[1.55] text-white/95 mb-3`}
        >
          &ldquo;Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan
          pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung
          dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa
          kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat
          tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.&rdquo;
        </p>

        <span
          style={{ transitionDelay: '550ms' }}
          className={`reveal ${isQuoteVisible ? 'show' : ''} font-bodoni text-[11px] sm:text-xs tracking-wide text-white`}
        >
          Q.S. Ar-Rum: 21
        </span>
      </section>

      <section
        ref={brideSectionRef}
        className="relative z-30 w-full bg-top bg-no-repeat bg-[length:100%_100%] flex flex-col items-center justify-start pt-12 pb-6 px-6 text-center overflow-hidden"
        style={{ backgroundImage: `url(${bgBride})` }}
      >
        <img
          src={bungaImg}
          alt=""
          style={{ transitionDelay: '100ms' }}
          className={`reveal ${isBrideVisible ? 'show' : ''} w-25 sm:w-30 h-auto mb-3 pointer-events-none select-none`}
        />

        <h2
          style={{ transitionDelay: '250ms' }}
          className={`reveal ${isBrideVisible ? 'show' : ''} font-aston text-[25px] sm:text-5xl text-[#4a6484] leading-[1.15] mb-4`}
        >
          We Are
          <br />
          Getting Married!
        </h2>

        <p
          style={{ transitionDelay: '400ms' }}
          className={`reveal ${isBrideVisible ? 'show' : ''} font-figtree text-[11px] sm:text-xs text-[#2b4263] max-w-[290px] sm:max-w-xs leading-relaxed mb-7`}
        >
          <span className="font-semibold">Assalamualaikum Wr. Wb.</span>
          <br />
          Dengan memohon Rahmat &amp; Ridho Allah SWT, kami bermaksud
          mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:
        </p>

        <h3
          style={{ transitionDelay: '550ms' }}
          className={`reveal ${isBrideVisible ? 'show' : ''} font-amiri text-base sm:text-lg tracking-[0.12em] text-[#4a6484] font-bold uppercase mb-7`}
        >
          BRIDE &amp; GROOM
        </h3>

        <div
          style={{ transitionDelay: '700ms' }}
          className={`reveal ${isBrideVisible ? 'show' : ''} w-48 h-64 sm:w-56 sm:h-72 rounded-full bg-white border-[1.5px] border-[#4a6484] shadow-inner overflow-hidden mb-6 flex items-center justify-center`}
        >
        </div>

        <h4
          style={{ transitionDelay: '850ms' }}
          className={`reveal ${isBrideVisible ? 'show' : ''} font-aston text-4xl sm:text-5xl text-[#4a6484] leading-none mb-2`}
        >
          Indah
        </h4>

        <p
          style={{ transitionDelay: '950ms' }}
          className={`reveal ${isBrideVisible ? 'show' : ''} font-bodoni text-sm sm:text-base text-[#2b4263] mb-2`}
        >
          Nuril Fajri Indah Imaniyah, S.Ag
        </p>

        <p
          style={{ transitionDelay: '1050ms' }}
          className={`reveal ${isBrideVisible ? 'show' : ''} font-bodoni text-[11px] sm:text-xs text-[#6e8bb0] leading-relaxed`}
        >
          Putri Pertama dari
          <br />
          Bapak Afdlol
          <br />
          &amp; Ibu Maria Ulfah, S.Pd.I.
        </p>
      </section>

      <section
        ref={groomSectionRef}
        className="relative z-30 w-full bg-top bg-no-repeat bg-[length:100%_100%] flex flex-col items-center justify-start pt-4 pb-16 px-6 text-center overflow-hidden"
        style={{ backgroundImage: `url(${bgBride})` }}
      >
        <span
          style={{ transitionDelay: '150ms' }}
          className={`reveal ${isGroomVisible ? 'show' : ''} font-amiri text-2xl sm:text-3xl text-[#4a6484] mb-6`}
        >
          &amp;
        </span>

        <div
          style={{ transitionDelay: '300ms' }}
          className={`reveal ${isGroomVisible ? 'show' : ''} w-48 h-64 sm:w-56 sm:h-72 rounded-full bg-white border-[1.5px] border-[#4a6484] shadow-inner overflow-hidden mb-6 flex items-center justify-center`}
        >
        </div>

        <h4
          style={{ transitionDelay: '450ms' }}
          className={`reveal ${isGroomVisible ? 'show' : ''} font-aston text-4xl sm:text-5xl text-[#4a6484] leading-none mb-2`}
        >
          Fahmi
        </h4>

        <p
          style={{ transitionDelay: '600ms' }}
          className={`reveal ${isGroomVisible ? 'show' : ''} font-bodoni text-sm sm:text-base text-[#2b4263] mb-2`}
        >
          Fahmi Zulfikar, S.Ag
        </p>

        <p
          style={{ transitionDelay: '750ms' }}
          className={`reveal ${isGroomVisible ? 'show' : ''} font-bodoni text-[11px] sm:text-xs text-[#6e8bb0] leading-relaxed`}
        >
          Putra Kelima dari
          <br />
          Bapak Markus Rukmana
          <br />
          &amp; Ibu Wida Ningsih
        </p>
      </section>
    </main>
  );
}

export default App;
