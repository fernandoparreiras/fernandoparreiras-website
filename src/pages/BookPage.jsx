import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import BookReflectionModal from '@/components/BookReflectionModal';
import PageSeo from '@/components/PageSeo';
import { ROUTE_METADATA } from '@/data/siteMetadata';
import { trackEvent } from '@/lib/analytics';

const AMAZON_URL = 'https://a.co/d/26dOrHC';
const REFLECTION_OFFER_SESSION_KEY = 'fernando_book_reflection_offer_seen';

const AmazonLink = ({ source, className, children }) => (
  <a
    href={AMAZON_URL}
    target="_blank"
    rel="noopener noreferrer"
    onClick={() => trackEvent('book_amazon_click', { source })}
    className={className}
  >
    {children}
  </a>
);

const BookPage = () => {
  const [isReflectionOpen, setIsReflectionOpen] = useState(false);
  const [reflectionSource, setReflectionSource] = useState('book_hero');
  const offerSeenRef = useRef(false);

  const openReflection = (source) => {
    offerSeenRef.current = true;
    window.sessionStorage.setItem(REFLECTION_OFFER_SESSION_KEY, '1');
    setReflectionSource(source);
    setIsReflectionOpen(true);
    trackEvent('book_reflection_modal_open', { source });
  };

  const closeReflection = () => {
    trackEvent('book_reflection_modal_dismiss', { source: reflectionSource });
    setIsReflectionOpen(false);
  };

  useEffect(() => {
    trackEvent('book_landing_view', { source: 'direct' });
  }, []);

  useEffect(() => {
    if (window.sessionStorage.getItem(REFLECTION_OFFER_SESSION_KEY)) return undefined;

    let hasReachedReadingTime = false;
    const maybeOpenReadingOffer = () => {
      if (!hasReachedReadingTime || offerSeenRef.current) return;
      const availableScroll = document.documentElement.scrollHeight - window.innerHeight;
      const readingDepth = availableScroll > 0 ? window.scrollY / availableScroll : 0;
      if (readingDepth < 0.5) return;

      offerSeenRef.current = true;
      window.sessionStorage.setItem(REFLECTION_OFFER_SESSION_KEY, '1');
      setReflectionSource('book_reading_depth');
      setIsReflectionOpen(true);
      trackEvent('book_reflection_offer_shown', { trigger: 'reading_depth', depth_percent: Math.round(readingDepth * 100) });
      trackEvent('book_reflection_modal_open', { source: 'book_reading_depth' });
    };
    const readingTimer = window.setTimeout(() => {
      hasReachedReadingTime = true;
      maybeOpenReadingOffer();
    }, 18000);

    window.addEventListener('scroll', maybeOpenReadingOffer, { passive: true });
    return () => {
      window.clearTimeout(readingTimer);
      window.removeEventListener('scroll', maybeOpenReadingOffer);
    };
  }, []);

  return (
    <main className="overflow-hidden bg-[#080908] pt-20">
      <PageSeo metadata={ROUTE_METADATA['/livro-ser/']} />
      <section className="border-b border-white/10 bg-cover bg-center" style={{ backgroundImage: "url('/images/content/books/ser-desk-background.png')" }}>
        <div className="container mx-auto grid min-h-[calc(100vh-5rem)] items-center gap-12 px-6 py-16 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:py-20">
          <div className="order-2 mx-auto w-full max-w-sm lg:order-1 lg:max-w-md">
            <img src="/images/content/books/livro-ser.webp" alt="Capa do livro SER — Reflexões e práticas de um SER comum, de Fernando Parreiras" width="764" height="1024" className="w-full border border-white/10 object-cover shadow-2xl" />
          </div>
          <div className="order-1 lg:order-2">
            <div className="h-px w-28 bg-[#d8ff57]" aria-hidden="true" />
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.26em] text-white/55">Um livro sobre o essencial</p>
            <h1 className="mt-6 max-w-4xl font-serif text-5xl font-semibold leading-[0.94] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">Quem é você quando títulos, cargos e negócios <span className="text-[#d8ff57]">ficam em silêncio?</span></h1>
            <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-white/65 sm:text-xl">
              <p>SER é um convite para olhar para dentro, redescobrir o que importa, alinhar propósito e viver uma jornada mais leve, autêntica e significativa.</p>
              <p>Reflexões e práticas reais para quem deseja ser mais presente, mais inteiro e mais vivo na vida que já tem.</p>
            </div>
            <div className="mt-10 flex flex-col gap-4 sm:items-start">
              <AmazonLink source="book_hero" className="inline-flex min-h-14 items-center justify-center gap-3 bg-[#d8ff57] px-7 font-black text-black transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]">Conhecer o livro na Amazon <ExternalLink className="h-4 w-4" aria-hidden="true" /></AmazonLink>
              <button type="button" onClick={() => { openReflection('book_hero'); trackEvent('book_reflection_cta_click', { source: 'book_hero' }); }} className="inline-flex min-h-12 items-center gap-3 border-b border-white/35 px-1 text-sm font-bold uppercase tracking-[0.18em] text-white/80 transition-colors hover:border-[#d8ff57] hover:text-[#d8ff57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]">Receber uma reflexão do SER <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#0a0b0a]" aria-label="Temas do livro">
        <div className="container mx-auto grid gap-8 px-6 py-16 md:grid-cols-3 lg:py-20">
        {[
          ['01', 'Identidade', 'Quem você é, para além dos papéis que desempenha.'],
          ['02', 'Propósito', 'Direção com sentido para uma vida mais inteira.'],
          ['03', 'Jornada', 'Mais presença hoje. Uma vida boa em todos os dias.'],
        ].map(([number, title, description]) => (
          <article key={title} className="border-l border-white/20 pl-6 first:border-l-0 first:pl-0 md:first:pr-6 md:not(:last-child):border-r md:not(:last-child):pr-8">
            <p className="text-xs font-bold tracking-[0.2em] text-[#d8ff57]">{number}</p>
            <h2 className="mt-5 font-serif text-3xl font-semibold text-white">{title}</h2>
            <p className="mt-3 max-w-xs leading-relaxed text-white/60">{description}</p>
          </article>
        ))}
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#0a0b0a] px-6 py-10 text-center sm:py-12">
        <p className="font-serif text-3xl italic text-white/90 sm:text-4xl">“Curta a jornada por onde passar.”</p>
        <p className="mt-7 text-xs font-bold uppercase tracking-[0.28em] text-white/55">Fernando Parreiras</p>
      </section>

      <section className="border-y border-white/10 bg-[#0d0e0d]">
        <div className="container mx-auto grid gap-10 px-6 py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20 lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#d8ff57]">Uma carta para você</p>
            <h2 className="mt-6 max-w-xl font-serif text-5xl font-semibold leading-[0.98] tracking-[-0.04em] text-white sm:text-6xl">Escrevi este livro para caminhar com as suas perguntas.</h2>
          </div>
          <div className="border-l border-white/20 pl-6 text-lg leading-relaxed text-white/70 sm:pl-9">
            <p>Mais do que trazer respostas prontas, quis compartilhar reflexões e práticas que me ajudam a viver de forma mais consciente, real e humana.</p>
            <p className="mt-5">Que este livro seja um companheiro na sua própria jornada.</p>
            <div className="mt-9 flex items-center gap-3">
              <span className="h-px w-8 bg-[#d8ff57]" aria-hidden="true" />
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/85">Fernando Parreiras</p>
            </div>
          </div>
        </div>
      </section>

      <BookReflectionModal isOpen={isReflectionOpen} onClose={closeReflection} source={reflectionSource} />
    </main>
  );
};

export default BookPage;
