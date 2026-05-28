import { useEffect, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";

import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchSummaries } from "../features/summaries/summariesSlice";

import { societies, plots } from "../mock/mockData";

import {
  DEFAULT_FILTER_VALUES,
  type FilterFormValues,
} from "../components/filters/types";

import { FiltersPanel } from "../components/filters/FiltersPanel";
import { SummaryCard } from "../components/summaries/SummaryCard";

export function SummaryListPage() {
  const dispatch = useAppDispatch();

  const summaries = useAppSelector((state) => state.summaries.items);
  const isLoading = useAppSelector((state) => state.summaries.isLoading);

  /**
   * useForm создаем именно здесь, на уровне страницы со списком сводок.
   *
   * control — нужен для Controller/useWatch.
   * watch — можно передавать в дочерние компоненты, если там нужно смотреть значения.
   * setValue — позволяет дочерним компонентам менять поля формы.
   * getValues — позволяет получить текущее значение формы без подписки на изменения.
   * reset — сброс всех фильтров к defaultValues.
   */
  const { control, watch, setValue, getValues, reset } = useForm<FilterFormValues>({
    defaultValues: DEFAULT_FILTER_VALUES,
  });

  /**
   * useWatch подписывает компонент на изменение конкретных полей формы.
   * Когда пользователь меняет фильтры, эти значения обновятся,
   * пересоберется apiFilters и уйдет новый запрос.
   */
  const summaryType = useWatch({ control, name: "summaryType" });
  const dateRange = useWatch({ control, name: "dateRange" });
  const selectedPlotIds = useWatch({ control, name: "selectedPlotIds" });
  const selectedSocietyIds = useWatch({ control, name: "selectedSocietyIds" });

  /**
   * Это объект фильтров, который реально можно отправлять на backend.
   * entityQuery сюда не включаем, потому что это просто текст поиска внутри dropdown.
   */
  const apiFilters = useMemo(() => {
    return {
      summaryType,
      dateFrom: dateRange?.from,
      dateTo: dateRange?.to,
      plotIds: selectedPlotIds ?? [],
      societyIds: selectedSocietyIds ?? [],
    };
  }, [summaryType, dateRange?.from, dateRange?.to, selectedPlotIds, selectedSocietyIds]);

  useEffect(() => {
    dispatch(fetchSummaries(apiFilters));
  }, [dispatch, apiFilters]);

  return (
    <div className="page">
      <FiltersPanel
        control={control}
        watch={watch}
        setValue={setValue}
        getValues={getValues}
        reset={reset}
        societies={societies}
        plots={plots}
      />

      <main className="summary-list">
        {isLoading && <div className="loading">Загрузка сводок...</div>}

        {!isLoading && summaries.length === 0 && (
          <div className="empty">По выбранным фильтрам сводок не найдено</div>
        )}

        {!isLoading &&
          summaries.map((summary) => (
            <SummaryCard key={summary.id} summary={summary} plots={plots} />
          ))}
      </main>
    </div>
  );
}
