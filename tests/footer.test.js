import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const footerPath = new URL('../src/components/Footer.jsx', import.meta.url);

test('footer preserves the community signature and all public destinations', async () => {
  const footer = await readFile(footerPath, 'utf8');

  for (const text of [
    'Todas as iniciativas fazem parte da',
    'Jó 8:7',
    'https://www.linkedin.com/in/fernandoparreiras/',
    'https://www.instagram.com/parreiras.fernando',
    'https://x.com/fernanparreiras',
    'https://open.spotify.com/artist/200NAUuo4aOwr7OOX7cVCd?si=HpQ01YWOT3WLHyHUOjw8Ng',
    'https://www.ted.com/talks/fernando_parreiras_ser',
    'https://www.youtube.com/watch?v=mtwjxzBipzs&t=3s',
    'https://sertalks.life/',
    'https://por.life/',
    '/#books',
  ]) assert.match(footer, new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));

  assert.match(footer, /aria-label="Navegação do rodapé"/);
  assert.match(footer, /rel="noopener noreferrer"/);
});
