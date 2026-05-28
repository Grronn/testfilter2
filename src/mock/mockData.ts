import type { Plot, Society } from "../components/filters/types";

export const societies: Society[] = [
  { id: "soc-1", name: "ЮганскНГ" },
  { id: "soc-2", name: "Башнефть" },
  { id: "soc-3", name: "СНГЕО СП-2" },
];

export const plots: Plot[] = [
  { id: "plot-1", name: "Тепловский", societyId: "soc-1" },
  { id: "plot-2", name: "Кудринский", societyId: "soc-1" },
  { id: "plot-3", name: "Мамонтовский", societyId: "soc-1" },
  { id: "plot-4", name: "Ново-Арланский", societyId: "soc-2" },
  { id: "plot-5", name: "Ново-Хазинская площадь", societyId: "soc-2" },
  { id: "plot-6", name: "Арланская площадь", societyId: "soc-2" },
];

export type Summary = {
  id: string;
  title: string;
  temperature: string;
  date: string;
  status: "active" | "completed" | "problem";
  customer: string;
  contractor: string;
  plotIds: string[];
  societyId: string;
};

export const summariesMock: Summary[] = [
  {
    id: "summary-1",
    title: "3D ТЕПЛ, КУДРИНСКИЙ, МАМОНТОВСКИЙ",
    temperature: "+13°C",
    date: "2026-04-07",
    status: "active",
    customer: "ЮганскНГ",
    contractor: "СНГЕО СП-2",
    plotIds: ["plot-1", "plot-2", "plot-3"],
    societyId: "soc-1",
  },
  {
    id: "summary-2",
    title: "3D НОВО-АРЛАНСКИЙ",
    temperature: "-40°C",
    date: "2026-04-07",
    status: "problem",
    customer: "Башнефть",
    contractor: "СНГЕО СП-3",
    plotIds: ["plot-4", "plot-5"],
    societyId: "soc-2",
  },
  {
    id: "summary-3",
    title: "2D АРЛАНСКАЯ ПЛОЩАДЬ",
    temperature: "-8°C",
    date: "2026-05-12",
    status: "completed",
    customer: "Башнефть",
    contractor: "СНГЕО СП-2",
    plotIds: ["plot-6"],
    societyId: "soc-2",
  },
];
