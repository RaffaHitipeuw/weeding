import { useEffect, useRef, useState } from 'react';
import bgUtama from './assets/bgutama.png';
import secondBg from './assets/secondbackground.png';
import kiriImg from './assets/kiri.png';
import kananImg from './assets/kanan.png';
import gapBg from './assets/gap.png';
import bgBride from './assets/bgbride.png';
import bungaImg from './assets/bunga.png';
import journeyBg from './assets/bgjourney.png';
import masjidImg from './assets/masjid.png';
import auditoriumImg from './assets/auditorium.png';
import nasheedAudio from './assets/nasheed.mp3';
import pengantinPriaImg from './assets/pengantinpria.png';
import pengantinPerempuanImg from './assets/pengantinperempuan.png';

function App() {
  const searchParams = new URLSearchParams(window.location.search);
  const guestName = searchParams.get('to') || 'Bapak/Ibu/Saudara/i';
  const isGeneratorPage = searchParams.has('buat-link');

  const [inputGuest, setInputGuest] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  const secondSectionRef = useRef(null);
  const quoteSectionRef = useRef(null);
  const brideSectionRef = useRef(null);
  const groomSectionRef = useRef(null);
  const journeySectionRef = useRef(null);
  const eventSectionRef = useRef(null);
  const giftSectionRef = useRef(null);
  const adabSectionRef = useRef(null);
  const closingSectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isQuoteVisible, setIsQuoteVisible] = useState(false);
  const [isBrideVisible, setIsBrideVisible] = useState(false);
  const [isGroomVisible, setIsGroomVisible] = useState(false);
  const [isJourneyVisible, setIsJourneyVisible] = useState(false);
  const [isEventVisible, setIsEventVisible] = useState(false);
  const [isGiftVisible, setIsGiftVisible] = useState(false);
  const [isAdabVisible, setIsAdabVisible] = useState(false);
  const [isClosingVisible, setIsClosingVisible] = useState(false);
  const [showGiftCards, setShowGiftCards] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState('');
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const startAudioOnFirstInteraction = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
            window.removeEventListener('click', startAudioOnFirstInteraction);
            window.removeEventListener('touchstart', startAudioOnFirstInteraction);
            window.removeEventListener('scroll', startAudioOnFirstInteraction);
          })
          .catch(() => {});
      }
    };

    window.addEventListener('click', startAudioOnFirstInteraction);
    window.addEventListener('touchstart', startAudioOnFirstInteraction);
    window.addEventListener('scroll', startAudioOnFirstInteraction);

    return () => {
      window.removeEventListener('click', startAudioOnFirstInteraction);
      window.removeEventListener('touchstart', startAudioOnFirstInteraction);
      window.removeEventListener('scroll', startAudioOnFirstInteraction);
    };
  }, []);

  const toggleAudio = (e) => {
    e.stopPropagation();
    if (!audioRef.current) return;

    if (audioRef.current.paused) {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleCopyAccount = (accountNumber) => {
    navigator.clipboard.writeText(accountNumber);
    setCopiedAccount(accountNumber);
    setTimeout(() => setCopiedAccount(''), 2000);
  };
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date('2026-12-27T07:00:00+07:00').getTime();

    const updateTimer = () => {
      const now = Date.now();
      const distance = Math.max(0, targetDate - now);

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / 1000 / 60) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    };

    updateTimer();
    const timerInterval = setInterval(updateTimer, 1000);
    return () => clearInterval(timerInterval);
  }, []);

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
          if (entry.target === journeySectionRef.current && entry.isIntersecting) {
            setIsJourneyVisible(true);
          }
          if (entry.target === eventSectionRef.current && entry.isIntersecting) {
            setIsEventVisible(true);
          }
          if (entry.target === giftSectionRef.current && entry.isIntersecting) {
            setIsGiftVisible(true);
          }
          if (entry.target === adabSectionRef.current && entry.isIntersecting) {
            setIsAdabVisible(true);
          }
          if (entry.target === closingSectionRef.current && entry.isIntersecting) {
            setIsClosingVisible(true);
          }
        });
      },
      { threshold: 0.15 }
    );

    if (secondSectionRef.current) observer.observe(secondSectionRef.current);
    if (quoteSectionRef.current) observer.observe(quoteSectionRef.current);
    if (brideSectionRef.current) observer.observe(brideSectionRef.current);
    if (groomSectionRef.current) observer.observe(groomSectionRef.current);
    if (journeySectionRef.current) observer.observe(journeySectionRef.current);
    if (eventSectionRef.current) observer.observe(eventSectionRef.current);
    if (giftSectionRef.current) observer.observe(giftSectionRef.current);
    if (adabSectionRef.current) observer.observe(adabSectionRef.current);
    if (closingSectionRef.current) observer.observe(closingSectionRef.current);

    return () => observer.disconnect();
  }, []);

  if (isGeneratorPage) {
    const baseUrl = window.location.origin + window.location.pathname;
    const generatedUrl = inputGuest.trim()
      ? `${baseUrl}?to=${encodeURIComponent(inputGuest.trim())}`
      : baseUrl;

    const waMessage = `Assalamu'alaikum Wr. Wb.\n\nTanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i *${
      inputGuest.trim() || 'Tamu Undangan'
    }* untuk menghadiri acara pernikahan kami:\n\n*Fahmi & Indah*\nAhad, 27 Desember 2026\n\nBerikut link undangan kami:\n${generatedUrl}\n\nMerupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.\n\nWassalamu'alaikum Wr. Wb.`;

    const handleCopyLink = () => {
      navigator.clipboard.writeText(generatedUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    };

    return (
      <div className="min-h-dvh w-full bg-[#f4f6f9] flex items-center justify-center p-5 font-figtree">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-lg border border-[#e2e8f0] p-6 sm:p-8">
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#6e8bb0] uppercase mb-1">
            GENERATOR UNDANGAN
          </p>
          <h1 className="font-amiri italic text-2xl sm:text-3xl text-[#1e2d42] mb-2">
            Buat Link Tamu
          </h1>
          <p className="text-xs text-[#6b7280] mb-6 leading-relaxed">
            Ketik nama tamu di bawah ini, lalu salin link atau langsung bagikan
            melalui WhatsApp.
          </p>

          <label className="block text-xs font-semibold text-[#1e2d42] mb-2">
            Nama Tamu Undangan
          </label>
          <input
            type="text"
            value={inputGuest}
            onChange={(e) => setInputGuest(e.target.value)}
            placeholder="Contoh: Ust. Ahmad Fauzi & Keluarga"
            className="w-full px-4 py-3 rounded-xl border border-[#cbd5e1] text-sm text-[#1e2d42] focus:outline-none focus:border-[#4a6484] mb-5"
          />

          <label className="block text-xs font-semibold text-[#1e2d42] mb-2">
            Hasil Link Undangan
          </label>
          <div className="w-full p-3 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] text-xs text-[#4a6484] break-all mb-5">
            {generatedUrl}
          </div>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleCopyLink}
              className="w-full py-3 rounded-xl border border-[#4a6484] text-[#1e2d42] text-xs font-semibold hover:bg-[#f1f5f9] transition-colors cursor-pointer"
            >
              {copiedLink ? 'Link Berhasil Disalin!' : 'Salin Link Undangan'}
            </button>

            <a
              href={`https://wa.me{encodeURIComponent(waMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-[#243b5e] text-white text-xs font-semibold text-center hover:bg-[#1e2d42] transition-colors"
            >
              Kirim Langsung via WhatsApp
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="relative">
    <section
      className="hero-section sticky top-0 z-0"
      style={{ backgroundImage: `url(${bgUtama})` }}
    >
      <div className="absolute bottom-22 left-1/2 -translate-x-1/2 w-full max-w-xs px-4 text-center">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl py-3 px-4 shadow-lg">
          <p className="font-figtree text-[10px] tracking-[0.18em] text-blue-100/80 uppercase mb-1">
            Kepada Yth.
          </p>
          <p className="font-amiri text-base sm:text-lg text-white font-semibold leading-snug">
            {guestName}
          </p>
        </div>
      </div>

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
          <span className="font-semibold">Assalamu'alaikum <br /> warahmatullahi wabarakatuh</span>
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
          <img
            src={pengantinPriaImg}
            alt="Fahmi Zulfikar"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <h4
          style={{ transitionDelay: '850ms' }}
          className={`reveal ${isBrideVisible ? 'show' : ''} font-aston text-4xl sm:text-5xl text-[#4a6484] leading-none mb-2`}
        >
          Fahmi
        </h4>

        <p
          style={{ transitionDelay: '950ms' }}
          className={`reveal ${isBrideVisible ? 'show' : ''} font-bodoni text-sm sm:text-base text-[#2b4263] mb-2`}
        >
          Fahmi Zulfikar, S.Ag
        </p>

        <p
          style={{ transitionDelay: '1050ms' }}
          className={`reveal ${isBrideVisible ? 'show' : ''} font-bodoni text-[11px] sm:text-xs text-[#6e8bb0] leading-relaxed`}
        >
          Putra Kelima dari
          <br />
          Bapak Markun Rukmana
          <br />
          &amp; Ibu Wida Ningsih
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
          <img
            src={pengantinPerempuanImg}
            alt="Nuril Fajri Indah Imaniyah"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <h4
          style={{ transitionDelay: '450ms' }}
          className={`reveal ${isGroomVisible ? 'show' : ''} font-aston text-4xl sm:text-5xl text-[#4a6484] leading-none mb-2`}
        >
          Indah
        </h4>

        <p
          style={{ transitionDelay: '600ms' }}
          className={`reveal ${isGroomVisible ? 'show' : ''} font-bodoni text-sm sm:text-base text-[#2b4263] mb-2`}
        >
          Nuril Fajri Indah Imaniyah, S.Ag
        </p>

        <p
          style={{ transitionDelay: '750ms' }}
          className={`reveal ${isGroomVisible ? 'show' : ''} font-bodoni text-[11px] sm:text-xs text-[#6e8bb0] leading-relaxed`}
        >
          Putri Pertama dari
          <br />
          Bapak Afdlol
          <br />
          &amp; Ibu Maria Ulfah, S.Pd.I.
        </p>
      </section>

      <section
        ref={journeySectionRef}
        className="relative z-30 w-full bg-top bg-no-repeat bg-[length:100%_100%] flex flex-col items-center justify-start py-12 px-5 sm:px-8 overflow-hidden"
        style={{ backgroundImage: `url(${journeyBg})` }}
      >
        <div className="w-full max-w-xs sm:max-w-sm bg-white/70  backdrop-blur-xs rounded-2xl shadow-lg border border-white/60 py-8 px-6 sm:px-8 flex flex-col items-center">
          <img
            src={bungaImg}
            alt=""
            style={{ transitionDelay: '100ms' }}
            className={`reveal ${isJourneyVisible ? 'show' : ''} w-20 sm:w-24 h-auto mb-2 pointer-events-none select-none`}
          />

          <h2
            style={{ transitionDelay: '250ms' }}
            className={`reveal ${isJourneyVisible ? 'show' : ''} font-birds text-3xl sm:text-4xl text-[#2b4263] text-center mb-6`}
          >
            Our Journey
          </h2>

          <div
            style={{ transitionDelay: '400ms' }}
            className={`reveal ${isJourneyVisible ? 'show' : ''} w-full text-left text-[11px] sm:text-xs leading-[1.55] space-y-3.5 text-[#4a6484]`}
          >
            <div>
              <h3 className="font-bodoni text-[#2b4263] text-xs sm:text-sm mb-1">
                Tentang Takdir, Ikhtiar, dan Penantian
              </h3>
              <p className="font-coolvetica mb-3">
                Ada pertemuan yang tidak pernah direncanakan, bahkan mungkin
                tidak pernah terbayangkan sebelumnya.
              </p>
              <p className="font-coolvetica mb-3">
                Kami pernah berada di lingkungan yang sama, dalam majelis dan
                forum yang sama, menapaki jalan menuntut ilmu. Namun, selama
                itu pula kami tidak saling mengenal apalagi berkomunikasi. Hingga
                akhirnya, Allah mempertemukan kami melalui jalan yang tidak
                pernah kami duga.
              </p>
              <p className="font-coolvetica">
                Pada Agustus 2025, melalui perantara seorang guru, proses
                ta&apos;aruf pun dimulai. Dengan niat baik, istikharah, dan melibatkan
                keluarga, kami berusaha mengenal satu sama lain dengan cara
                yang terjaga.
              </p>
            </div>

            <div>
              <h3 className="font-bodoni text-[#2b4263] text-xs sm:text-sm mb-1">
                Dari Garut menuju Lamongan.
              </h3>
              <p className="font-coolvetica mb-3">
                Pada 7 September 2025, sebuah perjalanan dari Garut menuju
                Lamongan menjadi bagian dari ikhtiar untuk saling mengenal
                melalui nazhar. Jarak yang jauh, perjalanan yang panjang, dan
                berbagai hal yang menyertainya menjadi kenangan tersendiri
                dalam perjalanan ini.
              </p>
              <p className="font-coolvetica">
                Kami menyadari bahwa tidak semua yang baik harus segera
                dimiliki. Ada waktu yang perlu ditunggu, pengabdian yang harus
                diselesaikan, serta keluarga yang perlu dimintai restu. Maka, kami
                belajar untuk bersabar dan menyerahkan setiap urusan kepada
                Allah.
              </p>
            </div>

            <div>
              <h3 className="font-bodoni text-[#2b4263] text-xs sm:text-sm mb-1">
                Menikah
              </h3>
              <p className="font-coolvetica mb-3">
                Hingga pada 9 Juli 2026, dengan izin Allah dan restu kedua
                keluarga, terlaksanalah khitbah sebagai langkah menuju ikatan
                yang lebih serius.
              </p>
              <p className="font-coolvetica mb-3">
                Alhamdulillah, kini kami memantapkan langkah untuk
                melangsungkan akad pernikahan pada:
              </p>
              <p className="font-coolvetica mb-3">
                27 Desember 2026
                <br />
                Masjid At-Taqwa, Paciran, Lamongan.
              </p>
              <p className="font-coolvetica mb-3">
                Bukan karena kami telah mengetahui bagaimana perjalanan ini
                akan berakhir, tetapi karena kami percaya bahwa setiap langkah
                yang diniatkan untuk kebaikan, disertai doa dan tawakal, layak
                untuk diperjuangkan.
              </p>
              <p className="font-coolvetica">
                Semoga Allah memberkahi pertemuan ini, menyempurnakan
                ikatan ini, dan menjadikan rumah tangga kami kelak sebagai
                tempat bertumbuh dalam iman, saling menguatkan dalam
                ketaatan, serta bersama-sama menuju surga-Nya.
              </p>
            </div>
          </div>

          <p
            style={{ transitionDelay: '550ms' }}
            className={`reveal ${isJourneyVisible ? 'show' : ''} font-amiri text-base sm:text-lg text-[#2b4263] text-center mt-6`}
            dir="rtl"
          >
            وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا
          </p>
        </div>
      </section>

      <section className="relative z-30 w-full bg-[#465872] text-white py-3.5 px-4 flex items-center justify-center">
        <div className="font-amsterdam flex items-start justify-center gap-2 sm:gap-3 text-center select-none">
          <div className="flex flex-col items-center">
            <span className="text-3xl sm:text-4xl leading-none tracking-tight">
              {String(timeLeft.days).padStart(2, '0')}
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.15em] mt-1">
              DAYS
            </span>
          </div>

          <span className="text-2xl sm:text-3xl leading-none pt-0.5">:</span>

          <div className="flex flex-col items-center">
            <span className="text-3xl sm:text-4xl leading-none tracking-tight">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.15em] mt-1">
              HOURS
            </span>
          </div>

          <span className="text-2xl sm:text-3xl leading-none pt-0.5">:</span>

          <div className="flex flex-col items-center">
            <span className="text-3xl sm:text-4xl leading-none tracking-tight">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.15em] mt-1">
              MINUTES
            </span>
          </div>

          <span className="text-2xl sm:text-3xl leading-none pt-0.5">:</span>

          <div className="flex flex-col items-center">
            <span className="text-3xl sm:text-4xl leading-none tracking-tight">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.15em] mt-1">
              SECONDS
            </span>
          </div>
        </div>
      </section>

      <section
        ref={eventSectionRef}
        className="relative z-30 w-full bg-[#fbfcfd] py-14 px-5 flex flex-col items-center justify-center text-center"
      >
        <p
          style={{ transitionDelay: '100ms' }}
          className={`reveal ${isEventVisible ? 'show' : ''} font-figtree text-[10px] sm:text-xs font-semibold tracking-[0.2em] text-[#6b7280] uppercase mb-1.5`}
        >
          SAVE THE DATE
        </p>

        <h2
          style={{ transitionDelay: '250ms' }}
          className={`reveal ${isEventVisible ? 'show' : ''} font-amiri italic text-2xl sm:text-3xl text-[#1e2d42] mb-7`}
        >
          Rangkaian Acara
        </h2>

        <div
          style={{ transitionDelay: '400ms' }}
          className={`reveal ${isEventVisible ? 'show' : ''} w-full max-w-[330px] sm:max-w-sm bg-white rounded-3xl border border-[#e5eaf0] shadow-xs py-8 px-5 flex flex-col items-center`}
        >
          <h3 className="font-amiri text-xl sm:text-2xl text-[#1e2d42] mb-1.5">
            Akad Nikah
          </h3>

          <p className="font-figtree text-[11px] sm:text-xs font-semibold text-[#374151] mb-5">
            Ahad, 27 Desember 2026 &bull; 07.00 WIB &ndash; Selesai
          </p>

          <div className="w-full mb-5 flex justify-center">
            <img
              src={masjidImg}
              alt="Masjid Jami' At-Taqwa Paciran"
              className="w-full max-w-[270px] h-auto object-contain rounded-xl"
            />
          </div>

          <h4 className="font-figtree text-sm sm:text-base font-bold text-[#1e2d42] mb-1.5">
            Masjid Jami&apos; At-Taqwa Paciran
          </h4>

          <p className="font-figtree text-[11px] sm:text-xs text-[#6b7280] max-w-[250px] leading-relaxed mb-6">
            Jl. Raya Daendles No. 164, Desa Paciran, Kec. Paciran, Kab. Lamongan, Jawa Timur
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Masjid+Jami'+At+Taqwa+Paciran+Lamongan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full border border-[#4a6484] text-[#1e2d42] font-figtree text-xs font-semibold hover:bg-[#4a6484] hover:text-white transition-colors"
          >
            <svg
              xmlns="http://w3.org"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.75}
              stroke="currentColor"
              className="w-4 h-4 text-[#4a6484] group-hover:text-white"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
              />
            </svg>
            Buka di Google Maps
          </a>
        </div>

        <div
          style={{ transitionDelay: '550ms' }}
          className={`reveal ${isEventVisible ? 'show' : ''} mt-6 w-full max-w-[330px] sm:max-w-sm bg-white rounded-3xl border border-[#e5eaf0] shadow-xs py-8 px-5 flex flex-col items-center`}
        >
          <h3 className="font-amiri text-xl sm:text-2xl text-[#1e2d42] mb-1.5">
            Resepsi
          </h3>

          <p className="font-figtree text-[11px] sm:text-xs font-semibold text-[#374151] mb-5">
            Ahad, 27 Desember 2026 &bull; 09.00 WIB &ndash; Selesai
          </p>

          <div className="w-full mb-5 flex justify-center">
            <img
              src={auditoriumImg}
              alt="Auditorium KH. Abd. Rahman Syamsuri"
              className="w-full max-w-[270px] h-auto object-contain rounded-xl"
            />
          </div>

          <h4 className="font-figtree text-sm sm:text-base font-bold text-[#1e2d42] mb-1.5">
            Auditorium KH. Abd. Rahman Syamsuri
          </h4>

          <p className="font-figtree text-[11px] sm:text-xs text-[#6b7280] max-w-[260px] leading-relaxed mb-6">
            Komplek Pondok Pesantren Karangasem, Jl. Pondok, Desa Paciran, Kec. Paciran, Kab. Lamongan, Jawa Timur
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Aula+KH.+Abd.+Rahman+Syamsuri+Paciran+Lamongan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full border border-[#4a6484] text-[#1e2d42] font-figtree text-xs font-semibold hover:bg-[#4a6484] hover:text-white transition-colors"
          >
            <svg
              xmlns="http://w3.org"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.75}
              stroke="currentColor"
              className="w-4 h-4 text-[#4a6484]"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
              />
            </svg>
            Buka di Google Maps
          </a>
        </div>
      </section>

      <section
        ref={giftSectionRef}
        className="relative z-30 w-full bg-[#243b5e] text-white py-14 px-5 flex flex-col items-center justify-center text-center overflow-hidden"
      >
        <div
          style={{ transitionDelay: '100ms' }}
          className={`reveal ${isGiftVisible ? 'show' : ''} mb-3 text-[#d4af37]`}
        >
          <svg
            xmlns="http://w3.org"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.6}
            stroke="currentColor"
            className="w-8 h-8 mx-auto"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 1 0 9.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1 1 14.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z"
            />
          </svg>
        </div>

        <h2
          style={{ transitionDelay: '250ms' }}
          className={`reveal ${isGiftVisible ? 'show' : ''} font-amiri italic text-2xl sm:text-3xl text-white mb-4`}
        >
          Wedding Gift
        </h2>

        <p
          style={{ transitionDelay: '400ms' }}
          className={`reveal ${isGiftVisible ? 'show' : ''} font-figtree text-[11px] sm:text-xs text-white/90 max-w-[310px] sm:max-w-sm leading-relaxed mb-7`}
        >
          Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun
          jika memberi adalah ungkapan tanda kasih, kami akan senang hati
          menerimanya yang tentu akan semakin melengkapi kebahagiaan kami.
        </p>

        <button
          type="button"
          onClick={() => setShowGiftCards((prev) => !prev)}
          style={{ transitionDelay: '550ms' }}
          className={`reveal ${isGiftVisible ? 'show' : ''} inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-white text-[#1e2d42] font-figtree text-xs font-semibold shadow-md hover:bg-blue-50 active:scale-95 transition-all cursor-pointer`}
        >
          <svg
            xmlns="http://w3.org"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.75}
            stroke="currentColor"
            className="w-4 h-4 text-[#243b5e]"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v3"
            />
          </svg>
          <span>
            {showGiftCards ? 'Sembunyikan Rekening' : 'Tampilkan Rekening Hadiah'}
          </span>
        </button>

        <div
          className={`grid transition-all duration-500 ease-in-out w-full max-w-[330px] sm:max-w-sm ${
            showGiftCards
              ? 'grid-rows-[1fr] opacity-100 mt-7'
              : 'grid-rows-[0fr] opacity-0 mt-0'
          }`}
        >
          <div className="overflow-hidden flex flex-col gap-4">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 text-left shadow-lg flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <span className="font-figtree text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-md bg-[#00a39d] text-white">
                  BSI
                </span>
                <span className="font-figtree text-[10px] text-white/70">
                  Bank Syariah Indonesia
                </span>
              </div>
              <p className="font-figtree text-lg sm:text-xl font-bold tracking-wider text-white mb-0.5">
                9050924840
              </p>
              <p className="font-figtree text-xs text-white/85 mb-4">
                a.n. Fahmi Zulfikar
              </p>
              <button
                type="button"
                onClick={() => handleCopyAccount('9050924840')}
                className="w-full py-2 rounded-xl bg-white text-[#243b5e] font-figtree text-xs font-semibold hover:bg-blue-50 active:scale-98 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedAccount === '9050924840' ? (
                  <>
                    <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-emerald-600">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                    <span className="text-emerald-700">Tersalin!</span>
                  </>
                ) : (
                  <>
                    <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" />
                    </svg>
                    <span>Salin Nomor Rekening</span>
                  </>
                )}
              </button>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 text-left shadow-lg flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <span className="font-figtree text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-md bg-[#00a39d] text-white">
                  BSI
                </span>
                <span className="font-figtree text-[10px] text-white/70">
                  Bank Syariah Indonesia
                </span>
              </div>
              <p className="font-figtree text-lg sm:text-xl font-bold tracking-wider text-white mb-0.5">
                7234144361
              </p>
              <p className="font-figtree text-xs text-white/85 mb-4">
                a.n. Nuril Fajri Indah Imaniyah
              </p>
              <button
                type="button"
                onClick={() => handleCopyAccount('7234144361')}
                className="w-full py-2 rounded-xl bg-white text-[#243b5e] font-figtree text-xs font-semibold hover:bg-blue-50 active:scale-98 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedAccount === '7234144361' ? (
                  <>
                    <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-emerald-600">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                    <span className="text-emerald-700">Tersalin!</span>
                  </>
                ) : (
                  <>
                    <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" />
                    </svg>
                    <span>Salin Nomor Rekening</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={adabSectionRef}
        className="relative z-30 w-full bg-[#fbfcfd] py-14 px-5 flex flex-col items-center justify-center"
      >
        <p
          style={{ transitionDelay: '100ms' }}
          className={`reveal ${isAdabVisible ? 'show' : ''} font-figtree text-[10px] sm:text-xs font-semibold tracking-[0.2em] text-[#6b7280] uppercase text-center mb-1.5`}
        >
          ETIKA TAMU UNDANGAN
        </p>

        <h2
          style={{ transitionDelay: '250ms' }}
          className={`reveal ${isAdabVisible ? 'show' : ''} font-amiri italic text-2xl sm:text-3xl text-[#1e2d42] text-center mb-7`}
        >
          Adab Menghadiri Acara
        </h2>

        <div className="w-full max-w-[330px] sm:max-w-sm flex flex-col gap-3.5">
          {/* Kartu 1: Berpakaian Sopan & Rapi */}
          <div
            style={{ transitionDelay: '350ms' }}
            className={`reveal ${isAdabVisible ? 'show' : ''} w-full bg-[#f4f6f9] rounded-2xl border border-[#e2e8f0] p-4 flex items-start gap-3.5 text-left`}
          >
            <div className="text-[#1e2d42] shrink-0 mt-0.5">
              <svg
                xmlns="http://w3.org"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.75}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8.25a2.25 2.25 0 1 0-2.12-3m2.12 3 8.25 5.25a1.5 1.5 0 0 1-.8 2.75H4.55a1.5 1.5 0 0 1-.8-2.75L12 8.25Z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-figtree text-xs sm:text-sm font-bold text-[#1e2d42] mb-1">
                Berpakaian Sopan &amp; Rapi
              </h3>
              <p className="font-figtree text-[11px] sm:text-xs text-[#6b7280] leading-relaxed">
                Mengenakan busana muslim atau muslimah yang menutup aurat dan
                menjaga adab berpakaian di area masjid.
              </p>
            </div>
          </div>

          {/* Kartu 2: Menghormati Waktu Acara */}
          <div
            style={{ transitionDelay: '500ms' }}
            className={`reveal ${isAdabVisible ? 'show' : ''} w-full bg-[#f4f6f9] rounded-2xl border border-[#e2e8f0] p-4 flex items-start gap-3.5 text-left`}
          >
            <div className="text-[#1e2d42] shrink-0 mt-0.5">
              <svg
                xmlns="http://w3.org"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.75}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-figtree text-xs sm:text-sm font-bold text-[#1e2d42] mb-1">
                Menghormati Waktu Acara
              </h3>
              <p className="font-figtree text-[11px] sm:text-xs text-[#6b7280] leading-relaxed">
                Hadir sesuai jadwal agar dapat mengikuti rangkaian akad nikah dan
                resepsi dengan khidmat.
              </p>
            </div>
          </div>

          {/* Kartu 3: Mendoakan Kedua Mempelai */}
          <div
            style={{ transitionDelay: '650ms' }}
            className={`reveal ${isAdabVisible ? 'show' : ''} w-full bg-[#f4f6f9] rounded-2xl border border-[#e2e8f0] p-4 flex items-start gap-3.5 text-left`}
          >
            <div className="text-[#1e2d42] shrink-0 mt-0.5">
              <svg
                xmlns="http://w3.org"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.75}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                />
              </svg>
            </div>
            <div className="w-full">
              <h3 className="font-figtree text-xs sm:text-sm font-bold text-[#1e2d42] mb-1">
                Mendoakan Kedua Mempelai
              </h3>
              <p className="font-figtree text-[11px] sm:text-xs text-[#6b7280] leading-relaxed mb-2">
                Turut memanjatkan doa keberkahan bagi mempelai:
              </p>
              <p
                dir="rtl"
                className="font-amiri text-base sm:text-lg text-[#1e2d42] text-right leading-loose mb-1.5"
              >
                بَارَكَ اللهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
              </p>
              <p className="font-figtree text-[11px] sm:text-xs text-[#6b7280] italic leading-relaxed">
                &ldquo;Semoga Allah memberkahi kalian berdua dalam suka dan duka
                dan semoga Allah mengumpulkan kalian di dalam kebaikan.&rdquo;
              </p>
            </div>
          </div>

          {/* Kartu 4: Menjaga Kebersihan */}
          <div
            style={{ transitionDelay: '800ms' }}
            className={`reveal ${isAdabVisible ? 'show' : ''} w-full bg-[#f4f6f9] rounded-2xl border border-[#e2e8f0] p-4 flex items-start gap-3.5 text-left`}
          >
            <div className="text-[#1e2d42] shrink-0 mt-0.5">
              <svg
                xmlns="http://w3.org"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.75}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-figtree text-xs sm:text-sm font-bold text-[#1e2d42] mb-1">
                Menjaga Kebersihan
              </h3>
              <p className="font-figtree text-[11px] sm:text-xs text-[#6b7280] leading-relaxed">
                Menjaga ketenangan selama prosesi akad nikah serta kebersihan
                lingkungan masjid dan auditorium.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer
        ref={closingSectionRef}
        className="relative z-30 w-full bg-[#102542] text-white py-14 px-6 flex flex-col items-center justify-center text-center"
      >
        <p
          style={{ transitionDelay: '100ms' }}
          className={`reveal ${isClosingVisible ? 'show' : ''} font-figtree text-[11px] sm:text-xs text-white/90 max-w-[300px] sm:max-w-sm leading-relaxed mb-6`}
        >
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.
        </p>

        <p
          style={{ transitionDelay: '250ms' }}
          className={`reveal ${isClosingVisible ? 'show' : ''} font-figtree text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#d4af37] uppercase mb-5`}
        >
          Wa'alaikumussalam warahmatullahi wabarakatuh
        </p>

        <h2
          style={{ transitionDelay: '400ms' }}
          className={`reveal ${isClosingVisible ? 'show' : ''} font-amiri italic text-2xl sm:text-3xl text-white mb-4`}
        >
          Fahmi &amp; Indah
        </h2>

        <p
          style={{ transitionDelay: '550ms' }}
          className={`reveal ${isClosingVisible ? 'show' : ''} font-figtree text-[11px] sm:text-xs tracking-[0.25em] text-white/75`}
        >
          27 . 12 . 2026
        </p>
      </footer>

      <audio ref={audioRef} src={nasheedAudio} loop preload="auto" />

      <button
        type="button"
        onClick={toggleAudio}
        aria-label={isPlaying ? 'Jeda Musik' : 'Putar Musik'}
        className="fixed bottom-5 right-5 z-50 w-11 h-11 rounded-full bg-[#1e2d42]/90 backdrop-blur-md border border-white/25 text-white shadow-lg flex items-center justify-center hover:bg-[#2b4263] active:scale-95 transition-all cursor-pointer"
      >
        {isPlaying ? (
          <svg
            xmlns="http://w3.org"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.75}
            stroke="currentColor"
            className="w-5 h-5 animate-[spin_6s_linear_infinite]"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 1 1-.99-3.467l2.31-.66a2.25 2.25 0 0 0 1.632-2.163Zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 1 1-.99-3.467l2.31-.66A2.25 2.25 0 0 0 9 15.553Z"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://w3.org"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.75}
            stroke="currentColor"
            className="w-5 h-5 text-white/75"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.25 9.75 19.5 12m0 0 2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6 4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z"
            />
          </svg>
        )}
      </button>
    </main> 
  );
}

export default App;
