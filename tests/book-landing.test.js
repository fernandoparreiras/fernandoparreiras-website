import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const bookPagePath = new URL('../src/pages/BookPage.jsx', import.meta.url);
const appPath = new URL('../src/App.jsx', import.meta.url);

test('book landing has both the Amazon purchase path and consented reflection capture', async () => {
  const [bookPage, app] = await Promise.all([readFile(bookPagePath, 'utf8'), readFile(appPath, 'utf8')]);
  for (const text of [
    'Quem é você quando títulos, cargos e negócios',
    'Uma carta para você',
    'Conhecer o livro na Amazon',
    'Receber uma reflexão do SER',
    '/images/content/books/livro-ser.webp',
    "trackEvent('book_amazon_click'",
    "trackEvent('book_landing_view'",
  ]) assert.match(bookPage, new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  assert.match(app, /<Route path="\/livro-ser" element={<BookPage \/>} \/>/);
});

test('book landing offers the reflection only after qualified reading, never on arrival', async () => {
  const bookPage = await readFile(bookPagePath, 'utf8');
  for (const text of [
    'REFLECTION_OFFER_SESSION_KEY',
    'readingDepth < 0.5',
    '}, 18000);',
    "'book_reading_depth'",
    "trackEvent('book_reflection_offer_shown'",
  ]) assert.match(bookPage, new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
});

test('book reflection form sends a distinct consented lead origin', async () => {
  const form = await readFile(new URL('../src/components/BookLeadForm.jsx', import.meta.url), 'utf8');
  for (const text of ["formType: 'book'", "sourcePath: '/livro-ser'", 'name="consent"', 'name="purchaseConsent"', 'role="status"']) {
    assert.match(form, new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }
});
