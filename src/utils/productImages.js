export const publicImageUrl = (folder, filename) =>
  `${import.meta.env.BASE_URL}${encodeURIComponent(folder).replace(/%26/g, "&")}/${encodeURIComponent(filename)}`;

export const productImageUrl = publicImageUrl;