export const isCardsSite =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'cards.swagsolutions.lk' ||
    new URLSearchParams(window.location.search).get('site') === 'cards');

export const cardsPrefix = isCardsSite ? '' : '/wedding';
