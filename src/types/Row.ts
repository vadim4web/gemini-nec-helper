export default interface Row {
  cktNo: number;
  phase: string;
  cbRating: string;
  description: string;
  connLoad?: number;
  wireType: string;
  conduitType: string;
}