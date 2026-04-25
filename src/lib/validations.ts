export const validateThaiAndNumbers = (text: string) => {
  const regex = /^[ก-๙0-9\s]+$/;
  return regex.test(text);
};
