import { useState, FormEvent, ChangeEvent } from "react";
import { CB_RATINGS, WIRE_TYPES, CONDUIT_TYPES, DEFAULT_LOADS } from "@/utils/staticData";
import Row from "@/types/Row";
import DefaultLoads from "@/types/DefaultLoads";

interface Props {
  onAdd: (row: Row) => void;
  nextCktNo: number;
}

function getLoad(device: string): number | undefined {
  return (DEFAULT_LOADS as Record<string, number>)[device];
}

export default function AddRowForm({ onAdd, nextCktNo }: Props) {
  const [cktNo, setCktNo] = useState(nextCktNo);
  const [phase, setPhase] = useState("C");
  const [cbRating, setCbRating] = useState("20A");
  const [description, setDescription] = useState<keyof DefaultLoads | string>("Spare");
  const [connLoad, setConnLoad] = useState<number | undefined>();
  const [wireType, setWireType] = useState(WIRE_TYPES[0].label);
  const [conduitType, setConduitType] = useState(CONDUIT_TYPES[0]);

  const handleDescriptionChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setDescription(value);
    const load = getLoad(value);
    if (load !== undefined) setConnLoad(load);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!description) return;
    const newRow: Row = {
      cktNo: nextCktNo,
      phase,
      cbRating,
      description: String(description),
      connLoad,
      wireType,
      conduitType,
    };
    onAdd(newRow);
    // НЕ очищаємо форму
  };

  return (
    <>
      <input
        type="number"
        value={cktNo}
        onChange={e => setCktNo(+e.target.value)}
        className="border border-gray-300 p-1 m-0 text-center w-full"
      />
      <input
        type="text"
        value={phase}
        onChange={e => setPhase(e.target.value)}
        className="border border-gray-300 p-1 m-0 text-center w-full"
      />
      <select
        value={cbRating}
        onChange={e => setCbRating(e.target.value)}
        className="border border-gray-300 m-0 w-full"
      >
        {CB_RATINGS.map(cb => (
          <option className="pr-[1rem]" key={cb} value={cb}>
            {cb}
          </option>
        ))}
      </select>
      <input
        type="text"
        value={description}
        onChange={handleDescriptionChange}
        className="border border-gray-300 p-1 m-0 w-full"
      />
      <input
        type="number"
        value={connLoad ?? ""}
        onChange={e => setConnLoad(Number(e.target.value))}
        className="border border-gray-300 p-1 m-0 text-center w-full"
      />
      <select
        value={wireType}
        onChange={e => setWireType(e.target.value)}
        className="border border-gray-300 p-1 m-0 w-full"
      >
        {WIRE_TYPES.map(w => <option key={w.label} value={w.label}>{w.label}</option>)}
      </select>
      <select
        value={conduitType}
        onChange={e => setConduitType(e.target.value)}
        className="border border-gray-300 p-1 m-0 w-full"
      >
        {CONDUIT_TYPES.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <button
        type="button"
        onClick={handleSubmit}
        className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
      >
        +
      </button>
    </>
  );
}
