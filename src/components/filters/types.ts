export type EntityMode = "plot" | "society";

export type SummaryType = "all" | "active" | "completed" | "problem";

export type DateRangeValue = {
  from?: string;
  to?: string;
};

export type FilterFormValues = {
  /**
   * Поле для левого select, где на скриншоте написано "все".
   */
  summaryType: SummaryType;

  /**
   * Период дат в формате YYYY-MM-DD.
   */
  dateRange: DateRangeValue;

  /**
   * Режим поиска:
   * plot — ищем участки;
   * society — ищем общества.
   */
  entityMode: EntityMode;

  /**
   * Текст, который пользователь вводит в поиск.
   * Его обычно не нужно отправлять на сервер.
   */
  entityQuery: string;

  selectedPlotIds: string[];
  selectedSocietyIds: string[];
};

export type Society = {
  id: string;
  name: string;
};

export type Plot = {
  id: string;
  name: string;

  /**
   * Id общества, к которому относится участок.
   * Это нужно для связанной фильтрации.
   */
  societyId: string;
};

export const DEFAULT_FILTER_VALUES: FilterFormValues = {
  summaryType: "all",
  dateRange: {},
  entityMode: "plot",
  entityQuery: "",
  selectedPlotIds: [],
  selectedSocietyIds: [],
};
