export const randomHexColor = (): string =>
  Array.from(crypto.getRandomValues(new Uint8Array(3))).reduce(
    (acc, el) => acc + el.toString(16).padStart(2, '0'),
    '#',
  );
