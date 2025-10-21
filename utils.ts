
export const generateRandomId = (): string => {
  return Math.random().toString().substring(2, 11);
};

export const generateRandomPassword = (): string => {
  return Math.random().toString(36).slice(-6);
};
