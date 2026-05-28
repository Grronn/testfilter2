import type {
  Control,
  UseFormGetValues,
  UseFormReset,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";

import type { FilterFormValues, Plot, Society } from "./types";

import { SummaryTypeSelect } from "./SummaryTypeSelect";
import { DateRangeFilter } from "./DateRangeFilter";
import { EntitySearchSelect } from "./EntitySearchSelect";
import { SelectedFilterChips } from "./SelectedFilterChips";

type FiltersPanelProps = {
  control: Control<FilterFormValues>;
  watch: UseFormWatch<FilterFormValues>;
  setValue: UseFormSetValue<FilterFormValues>;
  getValues: UseFormGetValues<FilterFormValues>;
  reset: UseFormReset<FilterFormValues>;

  societies: Society[];
  plots: Plot[];
};

export function FiltersPanel(props: FiltersPanelProps) {
  const { control, watch, setValue, getValues, reset, societies, plots } = props;

  return (
    <section className="filters-panel">
      <div className="filters-row">
        <SummaryTypeSelect control={control} />

        <DateRangeFilter control={control} setValue={setValue} />

        <EntitySearchSelect
          control={control}
          watch={watch}
          setValue={setValue}
          getValues={getValues}
          societies={societies}
          plots={plots}
        />

        <button type="button" className="clear-button" onClick={() => reset()}>
          очистить
        </button>

        <button type="button" className="menu-button" aria-label="Меню">
          ☰
        </button>
      </div>

      <SelectedFilterChips
        control={control}
        setValue={setValue}
        societies={societies}
        plots={plots}
      />
    </section>
  );
}
