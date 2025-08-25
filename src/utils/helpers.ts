/* eslint-disable @typescript-eslint/no-explicit-any */
export const generateContext = (rows: any[]) => {
  return rows.map(r => `${r.cktNo}: ${r.description}, ${r.cbRating}, ${r.connLoad ?? "N/A"} kVA, ${r.wireType}, ${r.conduitType}`).join("\n");
};

// Тут можна інтегрувати запит до Gemini AI
export const callGeminiAI = async (context: string, query: string) => {
  // fetch / API виклик до Gemini
};
