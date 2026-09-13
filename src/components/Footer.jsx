import React from 'react';
import { ArrowRight, BookOpen, Instagram, Linkedin, MessagesSquare, Mic2, Music2, Network, Twitter, Video } from 'lucide-react';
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
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/fernandoparreiras/', icon: Linkedin },
    { label: 'Instagram', href: 'https://www.instagram.com/parreiras.fernando', icon: Instagram },
    { label: 'X', href: 'https://x.com/fernanparreiras', icon: Twitter },
  ];
  const mediaLinks = [
    { label: 'Ouça no Spotify', href: 'https://open.spotify.com/artist/200NAUuo4aOwr7OOX7cVCd?si=HpQ01YWOT3WLHyHUOjw8Ng', icon: Music2 },
    { label: 'TED Talks', href: 'https://www.ted.com/talks/fernando_parreiras_ser', icon: Mic2 },
    { label: 'Jornada Cast', href: 'https://www.youtube.com/watch?v=mtwjxzBipzs&t=3s', icon: Video },
  ];
  const ecosystemLinks = [
    { label: 'Livros', href: '/#books', internal: true, icon: BookOpen },
    { label: 'SER Talks', href: 'https://sertalks.life/', icon: MessagesSquare },
    { label: 'POR.life', href: 'https://por.life/', icon: Network },
  ];

  const ExternalLink = ({ href, label, icon: Icon }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex min-h-11 items-center gap-3 text-base font-semibold text-white/75 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]"
    >
      {Icon && <Icon className="h-4 w-4 shrink-0 text-white/60 transition-colors group-hover:text-[#d8ff57]" aria-hidden="true" />}
      <span>{label}</span>
      <ArrowRight className="h-4 w-4 shrink-0 text-[#d8ff57] transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
    </a>
  );

  const FooterGroup = ({ title, links, className = '' }) => (
    <section className={className}>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">{title}</p>
      <ul className="mt-5 space-y-1">
        {links.map((item) => (
          <li key={item.label}>
            {item.internal ? (
              <a href={item.href} className="group inline-flex min-h-11 items-center gap-3 text-base font-semibold text-white/75 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]">
                {item.icon && <item.icon className="h-4 w-4 shrink-0 text-white/60 transition-colors group-hover:text-[#d8ff57]" aria-hidden="true" />}
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#d8ff57] transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
              </a>
            ) : <ExternalLink {...item} />}
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <footer className="border-t border-white/10 bg-black py-20 lg:py-24">
      <div className="container mx-auto px-6">
        <div className="border-b border-white/10 pb-14 text-center lg:pb-16">
          <p className="mx-auto max-w-5xl text-2xl font-medium leading-tight tracking-[-0.025em] text-white sm:text-3xl lg:text-4xl">
            Todas as iniciativas fazem parte da <a href="https://por.life/" target="_blank" rel="noopener noreferrer" className="font-bold text-[#d8ff57] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57]">POR.life</a>.
          </p>
          <p className="mt-7 flex items-center justify-center gap-4 text-xs font-medium uppercase tracking-[0.16em] text-white/45 before:h-px before:w-10 before:bg-white/20 after:h-px after:w-10 after:bg-white/20">
            Jó 8:7
          </p>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-3 md:gap-0 md:divide-x md:divide-white/15 lg:py-16">
          <FooterGroup title="Conectar" links={socialLinks} className="md:pr-8 lg:pr-16" />
          <FooterGroup title="Ouvir e assistir" links={mediaLinks} className="md:px-8 lg:px-16" />
          <FooterGroup title="Conhecer" links={ecosystemLinks} className="md:pl-8 lg:pl-16" />
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <nav aria-label="Navegação do rodapé" className="flex flex-wrap justify-center gap-y-2">
            {navigationLinks.map((item, index) => <Link key={item.href} to={item.href} className={`min-h-8 px-5 text-sm font-medium text-white/55 transition-colors hover:text-[#d8ff57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8ff57] ${index < navigationLinks.length - 1 ? 'border-r border-white/35' : ''}`}>{item.label}</Link>)}
          </nav>
          <p className="mt-8 text-xs text-white/45">© {currentYear} Fernando Parreiras. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
