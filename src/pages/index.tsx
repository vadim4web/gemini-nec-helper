import { useState } from "react";
import ScheduleTable from "../components/ScheduleTable";
import AddRowForm from "../components/AddRowForm";
import Row from "@/types/Row";

export default function Home() {
  const [rows, setRows] = useState<Row[]>([]);

  const addRow = (row: Row) => setRows(prev => [...prev, row]);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Gemini AI NEC Helper</h1>
      <ScheduleTable rows={rows}>
        <AddRowForm onAdd={addRow} nextCktNo={rows.length + 1} />
      </ScheduleTable>
    </div>
  );
}
