export const productImageUrl = (folder, filename) =>
  `${import.meta.env.BASE_URL}${encodeURIComponent(folder)}/${encodeURIComponent(filename)}`;
