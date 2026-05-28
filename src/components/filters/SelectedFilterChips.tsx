import { useWatch, type Control, type UseFormSetValue } from "react-hook-form";
import { Cross2Icon } from "@radix-ui/react-icons";

import type { FilterFormValues, Plot, Society } from "./types";

type SelectedFilterChipsProps = {
  control: Control<FilterFormValues>;
  setValue: UseFormSetValue<FilterFormValues>;

  societies: Society[];
  plots: Plot[];
};

function formatDate(dateKey?: string) {
  if (!dateKey) return "";

  const [year, month, day] = dateKey.split("-");
  return `${day}.${month}.${year}`;
}

export function SelectedFilterChips(props: SelectedFilterChipsProps) {
  const { control, setValue, societies, plots } = props;

  const dateRange = useWatch({ control, name: "dateRange" });
  const selectedPlotIds = useWatch({ control, name: "selectedPlotIds" });
  const selectedSocietyIds = useWatch({ control, name: "selectedSocietyIds" });

  function removeDateRange() {
    setValue("dateRange", {});
  }

  function removePlot(plotId: string) {
    setValue(
      "selectedPlotIds",
      selectedPlotIds.filter((id) => id !== plotId)
    );
  }

  function removeSociety(societyId: string) {
    setValue(
      "selectedSocietyIds",
      selectedSocietyIds.filter((id) => id !== societyId)
    );
  }

  const selectedPlots = plots.filter((plot) => selectedPlotIds.includes(plot.id));
  const selectedSocieties = societies.filter((society) => selectedSocietyIds.includes(society.id));

  const hasDate = dateRange?.from || dateRange?.to;
  const hasAnyChip = hasDate || selectedPlots.length > 0 || selectedSocieties.length > 0;

  if (!hasAnyChip) {
    return null;
  }

  return (
    <div className="selected-chips">
      {hasDate && (
        <button type="button" className="filter-chip" onClick={removeDateRange}>
          <span>
            период {formatDate(dateRange.from)}
            {dateRange.to ? ` — ${formatDate(dateRange.to)}` : ""}
          </span>
          <Cross2Icon />
        </button>
      )}

      {selectedSocieties.map((society) => (
        <button
          key={society.id}
          type="button"
          className="filter-chip"
          onClick={() => removeSociety(society.id)}
        >
          <span>{society.name}</span>
          <Cross2Icon />
        </button>
      ))}

      {selectedPlots.map((plot) => (
        <button
          key={plot.id}
          type="button"
          className="filter-chip"
          onClick={() => removePlot(plot.id)}
        >
          <span>{plot.name}</span>
          <Cross2Icon />
        </button>
      ))}
    </div>
  );
}
