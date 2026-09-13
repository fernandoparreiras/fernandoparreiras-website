import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { getAttribution, trackEvent } from '@/lib/analytics';

const fieldClassName = 'min-h-12 w-full border border-white/15 bg-black px-4 text-base text-white outline-none transition placeholder:text-white/40 focus:border-[#d8ff57] focus:ring-1 focus:ring-[#d8ff57]';

const BookLeadForm = ({ onSuccess, source = 'book_hero' }) => {
  const [status, setStatus] = useState('idle');
  const [firstName, setFirstName] = useState('');
  const attribution = useMemo(() => getAttribution(), []);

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
          formType: 'book',
          name: values.name,
          email: values.email,
          sourcePath: '/livro-ser',
          consent: values.consent === 'on',
          purchaseConsent: values.purchaseConsent === 'on',
          website: values.website,
          attribution,
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || payload.ok !== true) throw new Error('book_lead_delivery_failed');

      setFirstName(values.name.trim().split(/\s+/)[0] || '');
      setStatus('success');
      onSuccess?.();
      trackEvent('book_reflection_submit', {
        source,
        has_name: Boolean(values.name.trim()),
        utm_source: attribution.utm_source || 'direct',
      });
      form.reset();
    } catch {
      setStatus('error');
      trackEvent('book_reflection_submit_error', { source: 'book_landing' });
    }
  };

  if (status === 'success') {
    return (
      <div className="border border-[#d8ff57]/35 bg-[#d8ff57]/10 p-7 sm:p-9" role="status" tabIndex="-1">
        <CheckCircle2 className="h-8 w-8 text-[#d8ff57]" aria-hidden="true" />
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#d8ff57]">Inscrição confirmada</p>
        <h3 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white">{firstName ? `${firstName}, a conversa continua por e-mail.` : 'A conversa continua por e-mail.'}</h3>
        <p className="mt-4 max-w-xl leading-relaxed text-white/65">A primeira reflexão do SER chegará neste endereço quando houver algo que realmente mereça a sua pausa.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-4" noValidate>
      <input type="text" name="website" tabIndex="-1" autoComplete="off" className="hidden" aria-hidden="true" />
      <div>
        <label htmlFor="book-name" className="mb-2 block text-sm font-bold text-white">Como podemos chamar você? <span className="font-normal text-white/55">(opcional)</span></label>
        <input id="book-name" name="name" maxLength="120" autoComplete="name" placeholder="Seu nome" className={fieldClassName} />
      </div>
      <div>
        <label htmlFor="book-email" className="mb-2 block text-sm font-bold text-white">Seu melhor e-mail</label>
        <input id="book-email" name="email" type="email" maxLength="180" required autoComplete="email" placeholder="voce@email.com" className={fieldClassName} />
      </div>
      <label className="flex items-start gap-3 pt-1 text-sm leading-relaxed text-white/60">
        <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0 accent-[#d8ff57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]" />
        <span>Quero receber reflexões e conteúdos relacionados ao Livro SER, conforme a <a href="/privacidade" className="underline decoration-white/30 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]">política de privacidade</a>.</span>
      </label>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-white/60">
        <input type="checkbox" name="purchaseConsent" className="mt-1 h-4 w-4 shrink-0 accent-[#d8ff57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]" />
        <span>Também quero receber, em um e-mail separado, um convite para conhecer ou adquirir o Livro SER. <span className="text-white/45">(opcional)</span></span>
      </label>
      {status === 'error' && <p role="alert" className="border border-red-400/30 bg-red-400/5 p-4 text-sm text-red-100">Não foi possível confirmar sua inscrição agora. Tente novamente em alguns instantes.</p>}
      <div>
        <button type="submit" disabled={status === 'submitting'} className="inline-flex min-h-14 items-center justify-center gap-3 bg-[#d8ff57] px-7 font-black text-black transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57] disabled:cursor-wait disabled:opacity-70">
          {status === 'submitting' ? 'Confirmando…' : 'Quero receber'}
          {status !== 'submitting' && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
    </form>
  );
};

export default BookLeadForm;
