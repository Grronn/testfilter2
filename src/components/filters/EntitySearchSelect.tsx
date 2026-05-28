import { useMemo, useState } from "react";
import {
  Controller,
  useWatch,
  type Control,
  type UseFormGetValues,
  type UseFormSetValue,
  type UseFormWatch,
} from "react-hook-form";

import * as Popover from "@radix-ui/react-popover";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { CheckIcon, MagnifyingGlassIcon } from "@radix-ui/react-icons";

import type { EntityMode, FilterFormValues, Plot, Society } from "./types";

type EntitySearchSelectProps = {
  control: Control<FilterFormValues>;
  watch: UseFormWatch<FilterFormValues>;
  setValue: UseFormSetValue<FilterFormValues>;
  getValues: UseFormGetValues<FilterFormValues>;

  societies: Society[];
  plots: Plot[];
};

export function EntitySearchSelect(props: EntitySearchSelectProps) {
  const { control, setValue, getValues, societies, plots } = props;

  const [isOpen, setIsOpen] = useState(false);

  const entityMode = useWatch({ control, name: "entityMode" });
  const entityQuery = useWatch({ control, name: "entityQuery" });
  const selectedPlotIds = useWatch({ control, name: "selectedPlotIds" });
  const selectedSocietyIds = useWatch({ control, name: "selectedSocietyIds" });

  /**
   * Если выбраны общества, то в списке участков показываем только те участки,
   * которые относятся к выбранным обществам.
   */
  const availablePlots = useMemo(() => {
    if (!selectedSocietyIds || selectedSocietyIds.length === 0) {
      return plots;
    }

    return plots.filter((plot) => selectedSocietyIds.includes(plot.societyId));
  }, [plots, selectedSocietyIds]);

  /**
   * Если выбраны участки, то в списке обществ показываем только те общества,
   * к которым относятся выбранные участки.
   *
   * В реальном проекте эту логику можно заменить на правила из backend/справочников.
   */
  const availableSocieties = useMemo(() => {
    if (!selectedPlotIds || selectedPlotIds.length === 0) {
      return societies;
    }

    const societyIdsFromSelectedPlots = new Set(
      plots.filter((plot) => selectedPlotIds.includes(plot.id)).map((plot) => plot.societyId)
    );

    return societies.filter((society) => societyIdsFromSelectedPlots.has(society.id));
  }, [societies, plots, selectedPlotIds]);

  const options = useMemo(() => {
    const query = entityQuery.trim().toLowerCase();

    if (entityMode === "society") {
      return availableSocieties
        .filter((society) => society.name.toLowerCase().includes(query))
        .map((society) => ({ id: society.id, name: society.name }));
    }

    return availablePlots
      .filter((plot) => plot.name.toLowerCase().includes(query))
      .map((plot) => ({ id: plot.id, name: plot.name }));
  }, [entityMode, entityQuery, availableSocieties, availablePlots]);

  function getSelectedIdsByMode(mode: EntityMode) {
    if (mode === "society") {
      return getValues("selectedSocietyIds");
    }

    return getValues("selectedPlotIds");
  }

  function setSelectedIdsByMode(mode: EntityMode, ids: string[]) {
    if (mode === "society") {
      setValue("selectedSocietyIds", ids);
      return;
    }

    setValue("selectedPlotIds", ids);
  }

  function toggleOption(id: string) {
    const currentMode = getValues("entityMode");
    const selectedIds = getSelectedIdsByMode(currentMode);
    const isAlreadySelected = selectedIds.includes(id);

    const nextIds = isAlreadySelected
      ? selectedIds.filter((selectedId) => selectedId !== id)
      : [...selectedIds, id];

    setSelectedIdsByMode(currentMode, nextIds);
  }

  function isOptionSelected(id: string) {
    if (entityMode === "society") {
      return selectedSocietyIds?.includes(id);
    }

    return selectedPlotIds?.includes(id);
  }

  return (
    <div className="entity-filter">
      <Controller
        control={control}
        name="entityMode"
        render={({ field }) => (
          <ToggleGroup.Root
            type="single"
            value={field.value}
            onValueChange={(value) => {
              /**
               * Radix ToggleGroup может вернуть пустую строку,
               * если пользователь нажал на уже выбранный элемент.
               */
              if (!value) return;

              field.onChange(value as EntityMode);

              /**
               * При смене режима очищаем строку поиска,
               * чтобы старый текст не мешал новому списку.
               */
              setValue("entityQuery", "");
            }}
            className="entity-toggle"
          >
            <ToggleGroup.Item value="plot" className="entity-toggle-item">
              участок
            </ToggleGroup.Item>

            <ToggleGroup.Item value="society" className="entity-toggle-item">
              общество
            </ToggleGroup.Item>
          </ToggleGroup.Root>
        )}
      />

      <Popover.Root open={isOpen} onOpenChange={setIsOpen}>
        <Popover.Anchor asChild>
          <div className="entity-search">
            <MagnifyingGlassIcon />

            <Controller
              control={control}
              name="entityQuery"
              render={({ field }) => (
                <input
                  value={field.value}
                  onChange={field.onChange}
                  onFocus={() => setIsOpen(true)}
                  placeholder={entityMode === "society" ? "найти общество" : "найти участок"}
                />
              )}
            />
          </div>
        </Popover.Anchor>

        <Popover.Portal>
          <Popover.Content
            className="entity-dropdown"
            sideOffset={6}
            align="start"
            onOpenAutoFocus={(event) => {
              /**
               * Чтобы Popover не забирал фокус у input.
               */
              event.preventDefault();
            }}
          >
            {options.length === 0 && <div className="entity-empty">Ничего не найдено</div>}

            {options.map((option) => {
              const selected = isOptionSelected(option.id);

              return (
                <button
                  key={option.id}
                  type="button"
                  className={["entity-option", selected ? "entity-option-selected" : ""].join(" ")}
                  onClick={() => toggleOption(option.id)}
                >
                  <span>{option.name}</span>
                  {selected && <CheckIcon />}
                </button>
              );
            })}
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}
