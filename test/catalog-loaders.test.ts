import { describe, expect, it } from 'vitest';

import { parseAnchors } from '../src/catalog/loaders.js';

describe('parseAnchors', () => {
  it('resolves relative links against the official page and preserves absolute URLs', () => {
    const anchors = parseAnchors(
      '<a href="/content/estabilidadefinanceira/spi-pdf/participantes-spi-20261216.pdf">SPI PDF</a>' +
        '<a href="https://www.bcb.gov.br/content/estabilidadefinanceira/spi/participants.csv">SPI CSV</a>',
      'https://www.bcb.gov.br/estabilidadefinanceira/sistemapagamentosinstantaneos'
    );

    expect(anchors.map(anchor => anchor.href)).toEqual([
      'https://www.bcb.gov.br/content/estabilidadefinanceira/spi-pdf/participantes-spi-20261216.pdf',
      'https://www.bcb.gov.br/content/estabilidadefinanceira/spi/participants.csv',
    ]);
  });
});
