import { ARTICLE_SHARE_INTENTS } from './article-share-intents.js';

export { ARTICLE_SHARE_INTENTS };

const SITE_URL = 'https://fernandoparreiras.com.br';


const mediumByChannel = {
  email: 'email',
  whatsapp: 'messaging',
  copy: 'referral',
  native: 'share',
};

function trackedUrl(pathname, article, channel, placement) {
  const url = new URL(pathname, SITE_URL);
  url.searchParams.set('utm_source', channel);
  url.searchParams.set('utm_medium', mediumByChannel[channel] || 'social');
  url.searchParams.set('utm_campaign', 'conhecimento_compartilhamento');
  url.searchParams.set('utm_content', article.slug);
  url.searchParams.set('utm_term', placement);
  return url.toString();
}

function toHashtag(value) {
  const normalized = value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join('');
  return normalized ? `#${normalized}` : '';
}

function getKeyIdea(article) {
  return article.content?.find((section) => section.quote)?.quote || article.excerpt;
}

function getHashtags(article, limit) {
  return [...new Set([...article.tags.map(toHashtag), '#FernandoParreiras'].filter(Boolean))]
    .slice(0, limit)
    .join(' ');
}

export function buildArticleShareKit(article) {
  const intent = ARTICLE_SHARE_INTENTS[article.slug];
  if (!intent) throw new Error(`Copy de compartilhamento não definida para ${article.slug}.`);

  const articlePath = `/artigos/${article.slug}/`;
  const keyIdea = getKeyIdea(article);
  const urls = Object.fromEntries(
    ['linkedin', 'whatsapp', 'email', 'instagram', 'copy', 'native'].map((channel) => [
      channel,
      {
        article: trackedUrl(articlePath, article, channel, 'artigo'),
        lead: trackedUrl(intent.destination, article, channel, 'cta_comercial'),
      },
    ]),
  );

  const linkedinText = `“${keyIdea}”\n\n${article.title}\n\n${article.excerpt}\n\nPara a discussão: ${intent.discussion}\n\nLeia o artigo: ${urls.linkedin.article}\n\n${intent.commercialCta}\n${urls.linkedin.lead}\n\n${getHashtags(article, 3)}`;
  const whatsappText = `Uma leitura para nossa conversa:\n\n*${article.title}*\n${article.excerpt}\n\nUma pergunta: ${intent.discussion}\n\nLeia: ${urls.whatsapp.article}\n\n${intent.commercialCta}\n${urls.whatsapp.lead}`;
  const emailSubject = `Leitura para discutirmos: ${article.title}`;
  const emailBody = `Olá,\n\nCompartilho uma leitura de Fernando Parreiras:\n\n${article.title}\n${article.excerpt}\n\nUma pergunta para nossa conversa:\n${intent.discussion}\n\nArtigo completo:\n${urls.email.article}\n\n${intent.commercialCta}\n${urls.email.lead}`;
  const instagramText = `${keyIdea}\n\n${article.title}\n\n${article.excerpt}\n\nQuero abrir esta conversa: ${intent.discussion}\n\nLeia o artigo: ${urls.instagram.article}\n\n${intent.commercialCta}\n${urls.instagram.lead}\n\n${getHashtags(article, 5)}`;
  const copyText = `${article.title}\n\n${article.excerpt}\n\nPara a discussão: ${intent.discussion}\n\n${urls.copy.article}\n\n${intent.commercialCta}\n${urls.copy.lead}`;
  const nativeText = `${article.title}\n\n${intent.discussion}\n\n${intent.commercialCta}\n${urls.native.lead}`;

  return {
    intent,
    linkedin: {
      text: linkedinText,
      articleUrl: urls.linkedin.article,
      shareUrl: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(urls.linkedin.article)}`,
    },
    whatsapp: {
      text: whatsappText,
      shareUrl: `https://wa.me/?text=${encodeURIComponent(whatsappText)}`,
    },
    email: {
      subject: emailSubject,
      body: emailBody,
      shareUrl: `mailto:?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`,
    },
    instagram: { text: instagramText },
    copy: { text: copyText },
    native: {
      title: article.title,
      text: nativeText,
      url: urls.native.article,
    },
  };
}
