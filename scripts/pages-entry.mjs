// Pages cannot enforce the chart's server-side authentication. Publish only a link.
import { mkdir, writeFile } from 'node:fs/promises';
const url = URL.parse(process.env.CHART_URL || '');
if (!url || url.protocol !== 'https:' || url.username || url.password) {
  throw new Error('Set CHART_URL to the HTTPS URL of your authenticated Node deployment.');
}
const href = url.href.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
await mkdir('_pages');
await writeFile('_pages/index.html', `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="refresh" content="0;url=${href}"><title>Trading Chart</title><p><a href="${href}">Open Trading Chart</a></p></html>`);
