import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import BookLeadForm from '@/components/BookLeadForm';

const BookReflectionModal = ({ isOpen, onClose, source = 'book_hero' }) => {
  const reduceMotion = useReducedMotion();
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const isReadingOffer = source === 'book_reading_depth';

  useEffect(() => {
    if (!isOpen) return undefined;
    setIsSubmitted(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => closeRef.current?.focus(), 0);
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = [...panelRef.current.querySelectorAll('button:not([disabled]), input:not([disabled]), a[href]')];
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener('keydown', onKeyDown); };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && <motion.div className="fixed inset-0 z-[70] flex items-end bg-black/80 px-4 py-4 backdrop-blur-sm sm:items-center sm:justify-center sm:p-6" initial={reduceMotion ? false : { opacity: 0 }} animate={reduceMotion ? undefined : { opacity: 1 }} exit={reduceMotion ? undefined : { opacity: 0 }}>
        <motion.section ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="book-reflection-title" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: 18 }} transition={{ duration: 0.25 }} className="relative w-full max-w-xl border border-white/15 bg-[#101110] p-7 shadow-2xl sm:p-10">
          <button ref={closeRef} type="button" onClick={onClose} className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8ff57]" aria-label="Fechar inscrição"><X className="h-5 w-5" aria-hidden="true" /></button>
          {isSubmitted ? (
            <div className="py-10 text-center" role="status"><CheckCircle2 className="mx-auto h-10 w-10 text-[#d8ff57]" aria-hidden="true" /><p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#d8ff57]">Inscrição confirmada</p><h2 id="book-reflection-title" className="mt-3 text-3xl font-bold text-white">A conversa continua por e-mail.</h2><p className="mt-4 leading-relaxed text-white/65">Quando houver uma reflexão que mereça a sua pausa, ela chegará até você.</p><button type="button" onClick={onClose} className="mt-8 inline-flex min-h-12 items-center justify-center bg-[#d8ff57] px-6 font-black text-black transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]">Voltar ao livro</button></div>
          ) : <><p className="text-xs font-bold uppercase tracking-[0.22em] text-[#d8ff57]">{isReadingOffer ? 'Antes de seguir' : 'Para continuar a conversa'}</p><h2 id="book-reflection-title" className="mt-4 max-w-lg text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">{isReadingOffer ? 'Leve uma reflexão do SER com você.' : 'Uma reflexão para acompanhar o que você está vivendo.'}</h2><p className="mt-4 max-w-lg leading-relaxed text-white/65">{isReadingOffer ? 'Se esta conversa encontrou você no momento certo, deixe seu e-mail. A próxima pausa pode continuar por lá.' : 'Ideias sobre identidade, propósito e a jornada de viver com mais intenção. Sem pressa. Sem ruído.'}</p><BookLeadForm source={source} onSuccess={() => setIsSubmitted(true)} /></>}
        </motion.section>
      </motion.div>}
    </AnimatePresence>
  );
};

export default BookReflectionModal;
