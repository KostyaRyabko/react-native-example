export const serializeData = <T = any>(rawData: T) => {
  const formData = new FormData();

  Object.entries(rawData).forEach(([key, value]) =>
    formData.append(key, value),
  );

  return formData;
};
