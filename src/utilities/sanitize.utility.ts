const sanitizeNumber = (value: string | number): number => {
  if (typeof value === "string") {
    return Number(value.replace(/,/g, ""));
  }
  return Number(Number(value).toFixed(2));
};

export { sanitizeNumber };
