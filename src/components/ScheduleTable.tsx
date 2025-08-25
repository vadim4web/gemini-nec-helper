// import { Dispatch, SetStateAction } from "react";

interface Row {
  cktNo: number;
  phase: string;
  cbRating: string;
  description: string;
  connLoad?: number;
  wireType: string;
  conduitType: string;
}

interface Props {
  rows: Row[];
  children?: React.ReactNode; // сюди вставимо AddRowForm
}

export default function ScheduleTable({ rows, children }: Props) {
  return (
    <div className="border border-gray-300 rounded overflow-hidden">
      {/* Header */}
      <div className="grid grid-cols-[80px_40px_100px_1fr_100px_120px_120px_60px] bg-gray-200 border-b border-gray-300">
        <div className="border-r border-gray-300 p-2 text-center">CKT No</div>
        <div className="border-r border-gray-300 p-2 text-center">Ø</div>
        <div className="border-r border-gray-300 p-2 text-center">C/B RATING</div>
        <div className="border-r border-gray-300 p-2 text-center">Description</div>
        <div className="border-r border-gray-300 p-2 text-center">CONN. LOAD</div>
        <div className="border-r border-gray-300 p-2 text-center">Wire</div>
        <div className="border-r border-gray-300 p-2 text-center">Conduit</div>
        <div className="p-2"></div> {/* для кнопки + */}
      </div>

      {/* Rows */}
      {rows.map((row) => (
        <div
          key={row.cktNo}
          className="grid grid-cols-[80px_40px_100px_1fr_100px_120px_120px_60px] border-b border-gray-300"
        >
          <div className="border-r border-gray-300 p-2 text-center">{row.cktNo}</div>
          <div className="border-r border-gray-300 p-2 text-center">{row.phase}</div>
          <div className="border-r border-gray-300 p-2 text-center">{row.cbRating}</div>
          <div className="border-r border-gray-300 p-2">{row.description}</div>
          <div className="border-r border-gray-300 p-2 text-center">{row.connLoad ?? "-"}</div>
          <div className="border-r border-gray-300 p-2 text-center">{row.wireType}</div>
          <div className="border-r border-gray-300 p-2 text-center">{row.conduitType}</div>
          <div className="p-2"></div> {/* для кнопки + */}
        </div>
      ))}

      {/* AddRowForm */}
      {children
        && <div className="grid grid-cols-[80px_40px_100px_1fr_100px_120px_120px_60px]">
          {children}
        </div>}
    </div>
  );
}
