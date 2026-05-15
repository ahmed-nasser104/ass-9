import bcrypt from "bcrypt";
export const generateHash = async (planeText) => {
  const text = await bcrypt.hash(planeText, 10);
  return text;
};

export const compareHash = async (text, cypherText) => {
  const isTrue = await bcrypt.compare(text, cypherText);
  return isTrue;
};
