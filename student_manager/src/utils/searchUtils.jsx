export const normalizeName = (str) => {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
};

export const isFuzzyMatch = (a, b) => {
  if (Math.abs(a.length - b.length) > 1) return false;

  if (a === b) return true;

  let differences = 0;
  let i = 0,
    j = 0;

  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      differences++;
      if (differences > 1) return false;

      if (a.length > b.length) {
        i++;
      } else if (b.length > a.length) {
        j++;
      } else {
        i++;
        j++;
      }
    }
  }

  differences += a.length - i + (b.length - j);

  return differences <= 1;
};
