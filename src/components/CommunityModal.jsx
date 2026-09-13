import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { getAttribution, trackEvent } from '@/lib/analytics';

const DISMISS_KEY = 'fp-community-modal-dismissed-at';
const SUBSCRIBED_KEY = 'fp-community-subscribed';
const DISMISS_DURATION = 30 * 24 * 60 * 60 * 1_000;

const fieldClassName = 'min-h-12 w-full border border-white/15 bg-black/40 px-4 py-3 text-base text-white outline-none transition placeholder:text-white/45 focus:border-[#d8ff57] focus:ring-1 focus:ring-[#d8ff57]';

const canShowCommunityModal = () => {
  try {
    if (window.localStorage.getItem(SUBSCRIBED_KEY) === 'true') return false;
    const dismissedAt = Number.parseInt(window.localStorage.getItem(DISMISS_KEY) ?? '', 10);
    return !Number.isFinite(dismissedAt) || Date.now() - dismissedAt >= DISMISS_DURATION;
  } catch {
    return true;
  }
};

const CommunityModal = () => {
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState('idle');
  const [firstName, setFirstName] = useState('');
  const closeButtonRef = useRef(null);
  const panelRef = useRef(null);
  const startedRef = useRef(false);
  const attribution = useMemo(() => getAttribution(), []);

  useEffect(() => {
    if (location.pathname !== '/' || !canShowCommunityModal()) return undefined;

    const timer = window.setTimeout(() => {
      setStatus('idle');
      setIsOpen(true);
      trackEvent('community_modal_view', { source: 'home' });
    }, 850);
    return () => window.clearTimeout(timer);
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => (status === 'success' ? panelRef : closeButtonRef).current?.focus(), 0);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        dismiss();
        return;
      }

      if (event.key !== 'Tab') return;
      const focusableElements = panelRef.current
        ? [...panelRef.current.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])')]
        : [];
      const firstElement = focusableElements[0];
      const lastElement = focusableElements.at(-1);
      if (!firstElement || !lastElement) return;

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, status]);

  const dismiss = () => {
    try {
      window.localStorage.setItem(DISMISS_KEY, Date.now().toString());
    } catch {
      // Storage can be unavailable in privacy-focused browsers; closing still works.
    }
    setIsOpen(false);
    trackEvent('community_modal_dismiss', { source: 'home', state: status });
  };

  const handleStart = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent('community_modal_start', { source: 'home' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          formType: 'community',
          name: values.name,
          email: values.email,
          sourcePath: '/',
          consent: values.consent === 'on',
          website: values.website,
          attribution,
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || payload.ok !== true) throw new Error('community_delivery_failed');

      try {
        window.localStorage.setItem(SUBSCRIBED_KEY, 'true');
      } catch {
        // The submission remains valid even if local storage is unavailable.
      }
      setFirstName(values.name.trim().split(/\s+/)[0] || '');
      setStatus('success');
      trackEvent('community_modal_submit', {
        source: 'home',
        has_name: Boolean(values.name.trim()),
        utm_source: attribution.utm_source || 'direct',
      });
      form.reset();
    } catch {
      setStatus('error');
      trackEvent('community_modal_submit_error', { source: 'home' });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end bg-black/80 px-4 py-4 backdrop-blur-sm sm:items-center sm:justify-center sm:p-6"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={reduceMotion ? undefined : { opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
        >
          <motion.section
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="community-modal-title"
            tabIndex="-1"
            initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 18, scale: 0.985 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="relative w-full max-w-xl overflow-y-auto border border-white/15 bg-[#111211] shadow-2xl sm:max-h-[calc(100vh-3rem)]"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={dismiss}
              className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8ff57]"
              aria-label="Fechar convite da Comunidade"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {status === 'success' ? (
              <div className="flex min-h-[32rem] flex-col items-center justify-center px-7 py-12 text-center sm:px-12">
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.55 }}
                  animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
                  transition={{ delay: 0.06, type: 'spring', stiffness: 250, damping: 18 }}
                  className="flex h-20 w-20 items-center justify-center rounded-full border border-[#d8ff57]/50 bg-[#d8ff57]/10 shadow-[0_0_50px_rgba(216,255,87,0.16)]"
                >
                  <CheckCircle2 className="h-10 w-10 text-[#d8ff57]" strokeWidth={1.8} aria-hidden="true" />
                </motion.div>
                <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-[#d8ff57]">Cadastro confirmado</p>
                <h2 id="community-modal-title" className="mt-3 max-w-md text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
                  Bem-vindo à Comunidade{firstName ? `, ${firstName}` : ''}.
                </h2>
                <p className="mt-5 max-w-md text-base font-light leading-relaxed text-white/65 sm:text-lg">
                  Seu lugar está reservado. Você receberá conteúdos, artigos e oportunidades de carreira quando houver algo relevante para compartilhar.
                </p>
                <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
                  <a href="/artigos" className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#d8ff57] px-6 text-sm font-black text-black transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]">
                    Explorar artigos <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button type="button" onClick={dismiss} className="inline-flex min-h-12 items-center justify-center px-5 text-sm font-bold text-white/75 transition-colors hover:text-[#d8ff57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]">
                    Continuar no site
                  </button>
                </div>
              </div>
            ) : (
              <div className="px-6 pb-7 pt-12 sm:px-10 sm:pb-10 sm:pt-14">
                <div className="flex h-11 w-11 items-center justify-center bg-[#d8ff57] text-black">
                  <Sparkles className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </div>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#d8ff57]">Comunidade</p>
                <h2 id="community-modal-title" className="mt-3 max-w-lg text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                  Ideias e oportunidades para seguir em movimento.
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-white/65 sm:text-lg">
                  Faça parte da Comunidade e receba conteúdos, artigos e oportunidades de carreira. É gratuito.
                </p>

                {status === 'error' && (
                  <div role="alert" className="mt-6 border border-red-400/30 bg-red-400/5 p-4 text-sm leading-relaxed text-red-100">
                    Não consegui confirmar seu cadastro agora. Tente novamente em alguns instantes.
                  </div>
                )}

                <form onSubmit={handleSubmit} onFocus={handleStart} className="mt-7 space-y-4">
                  <input type="text" name="website" tabIndex="-1" autoComplete="off" className="hidden" aria-hidden="true" />
                  <div>
                    <label htmlFor="community-name" className="mb-2 block text-sm font-bold text-white">Como podemos chamar você? <span className="font-normal text-white/60">(opcional)</span></label>
                    <input id="community-name" name="name" autoComplete="name" maxLength="120" placeholder="Seu nome" className={fieldClassName} />
                  </div>
                  <div>
                    <label htmlFor="community-email" className="mb-2 block text-sm font-bold text-white">Seu melhor e-mail</label>
                    <input id="community-email" name="email" type="email" autoComplete="email" required maxLength="180" placeholder="voce@email.com" className={fieldClassName} />
                  </div>
                  <label className="flex items-start gap-3 pt-1 text-sm leading-relaxed text-white/60">
                    <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0 accent-[#d8ff57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]" />
                    <span>Quero receber conteúdos, artigos e oportunidades de carreira, conforme a <a href="/privacidade" className="underline decoration-white/30 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]">política de privacidade</a>.</span>
                  </label>
                  <button type="submit" disabled={status === 'submitting'} className="group mt-2 inline-flex min-h-14 w-full items-center justify-center gap-3 bg-[#d8ff57] px-7 font-black text-black transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57] disabled:cursor-wait disabled:opacity-70 sm:w-auto">
                    {status === 'submitting' ? 'Confirmando…' : 'Quero fazer parte'}
                    {status !== 'submitting' && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  </button>
                </form>
                <button type="button" onClick={dismiss} className="mt-5 text-sm font-semibold text-white/55 underline decoration-white/20 underline-offset-4 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]">
                  Agora não, obrigado
                </button>
              </div>
            )}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommunityModal;
