import React from 'react';
import { ArrowUpRight, Sprout } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const navigationLinks = [
    { label: 'Soluções', href: '/solucoes' },
    { label: 'Negócios', href: '/negocios' },
    { label: 'Cases', href: '/cases' },
    { label: 'Conteúdo', href: '/conteudos' },
    { label: 'Contato', href: '/contato' },
    { label: 'Privacidade', href: '/privacidade' }
  ];
  const socialLinks = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/fernandoparreiras/' },
    { label: 'Instagram', href: 'https://www.instagram.com/parreiras.fernando' },
    { label: 'X', href: 'https://x.com/fernanparreiras' },
  ];
  const mediaLinks = [
    { label: 'Ouça no Spotify', href: 'https://open.spotify.com/artist/200NAUuo4aOwr7OOX7cVCd?si=HpQ01YWOT3WLHyHUOjw8Ng' },
    { label: 'TED Talks', href: 'https://www.ted.com/talks/fernando_parreiras_ser' },
    { label: 'Jornada Cast', href: 'https://www.youtube.com/watch?v=mtwjxzBipzs&t=3s' },
  ];
  const ecosystemLinks = [
    { label: 'Livros', href: '/#books', internal: true },
    { label: 'SER Talks', href: 'https://sertalks.life/' },
    { label: 'POR.life', href: 'https://por.life/' },
  ];

  const ExternalLink = ({ href, label }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex min-h-11 items-center gap-2 text-base font-semibold text-white/75 transition-colors hover:text-[#d8ff57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]"
    >
      <span>{label}</span>
      <ArrowUpRight className="h-3.5 w-3.5 text-[#d8ff57] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 motion-reduce:transition-none" aria-hidden="true" />
    </a>
  );

  const FooterGroup = ({ title, links }) => (
    <section>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">{title}</p>
      <ul className="mt-5 space-y-1">
        {links.map((item) => (
          <li key={item.label}>
            {item.internal ? (
              <a href={item.href} className="group inline-flex min-h-11 items-center gap-2 text-base font-semibold text-white/75 transition-colors hover:text-[#d8ff57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]">
                <span>{item.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#d8ff57] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 motion-reduce:transition-none" aria-hidden="true" />
              </a>
            ) : <ExternalLink {...item} />}
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <footer className="border-t border-white/10 bg-black pb-24 pt-16 lg:pb-12 lg:pt-24">
      <div className="container mx-auto px-6">
        <div className="border-b border-white/10 pb-14 text-center lg:pb-20">
          <Link to="/" className="inline-flex text-xl font-black tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]">
            <span className="text-white">Fernando</span><span className="ml-1 text-[#d8ff57]">Parreiras</span>
          </Link>
          <p className="mx-auto mt-8 max-w-5xl text-4xl font-light leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            Todas as iniciativas fazem parte da <a href="https://por.life/" target="_blank" rel="noopener noreferrer" className="font-bold text-[#d8ff57] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]">POR.life</a>.
          </p>
          <p className="mt-7 flex items-center justify-center gap-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/45 before:h-px before:w-8 before:bg-white/25 after:h-px after:w-8 after:bg-white/25">
            Jó 8:7
          </p>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-3 lg:gap-16 lg:py-16">
          <FooterGroup title="Conectar" links={socialLinks} />
          <FooterGroup title="Ouvir e assistir" links={mediaLinks} />
          <FooterGroup title="Conhecer" links={ecosystemLinks} />
        </div>

        <div className="flex flex-col gap-7 border-t border-white/10 py-7 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Navegação do rodapé" className="flex flex-wrap gap-x-5 gap-y-2">
            {navigationLinks.map((item) => <Link key={item.href} to={item.href} className="min-h-10 text-sm font-semibold text-white/55 transition-colors hover:text-[#d8ff57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]">{item.label}</Link>)}
          </nav>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-white/45 lg:justify-end">
            <Link to="/epitafio" className="inline-flex min-h-10 items-center gap-2 font-bold transition-colors hover:text-[#d8ff57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]">
              <Sprout className="h-3.5 w-3.5" aria-hidden="true" /> Epitáfio 18.11.2081
            </Link>
            <span>© {currentYear} Fernando Parreiras. Todos os direitos reservados.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
