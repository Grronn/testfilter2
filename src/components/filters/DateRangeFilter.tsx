import { useMemo, useState } from "react";
import { useWatch, type Control, type UseFormSetValue } from "react-hook-form";
import * as Popover from "@radix-ui/react-popover";
import { CalendarIcon } from "@radix-ui/react-icons";

import type { FilterFormValues } from "./types";

type DateRangeFilterProps = {
  control: Control<FilterFormValues>;
  setValue: UseFormSetValue<FilterFormValues>;
};

function toDateKey(date: Date) {
  /**
   * Формат YYYY-MM-DD удобно отправлять на backend
   * и удобно сравнивать как строку.
   */
  return date.toISOString().slice(0, 10);
}

function formatDateForView(dateKey?: string) {
  if (!dateKey) return "";

  const [year, month, day] = dateKey.split("-");
  return `${day}.${month}.${year}`;
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getCalendarCells(viewDate: Date) {
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);

  /**
   * В JS воскресенье — 0.
   * Для календаря как на русском интерфейсе делаем понедельник первым днем.
   */
  const firstDay = new Date(year, month, 1).getDay();
  const mondayBasedFirstDay = firstDay === 0 ? 6 : firstDay - 1;

  const cells: Date[] = [];

  /**
   * Дни прошлого месяца, чтобы сетка начиналась ровно.
   */
  for (let i = mondayBasedFirstDay - 1; i >= 0; i--) {
    cells.push(new Date(year, month, -i));
  }

  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(new Date(year, month, day));
  }

  /**
   * 42 ячейки = 6 строк по 7 дней.
   */
  while (cells.length < 42) {
    const lastDate = cells[cells.length - 1];
    const nextDate = new Date(lastDate);
    nextDate.setDate(lastDate.getDate() + 1);
    cells.push(nextDate);
  }

  return cells;
}

export function DateRangeFilter({ control, setValue }: DateRangeFilterProps) {
  const [isOpen, setIsOpen] = useState(false);

  /**
   * Месяц, который сейчас открыт в календаре.
   * Для примера ставим май 2026, как на скриншоте.
   */
  const [viewDate, setViewDate] = useState(() => new Date(2026, 4, 1));

  const dateRange = useWatch({
    control,
    name: "dateRange",
  });

  const cells = useMemo(() => getCalendarCells(viewDate), [viewDate]);

  const title = useMemo(() => {
    const monthName = viewDate.toLocaleString("ru-RU", {
      month: "long",
    });

    return `${monthName} ${viewDate.getFullYear()}`;
  }, [viewDate]);

  const buttonLabel = useMemo(() => {
    if (dateRange?.from && dateRange?.to) {
      return `период ${formatDateForView(dateRange.from)} — ${formatDateForView(dateRange.to)}`;
    }

    if (dateRange?.from) {
      return `период с ${formatDateForView(dateRange.from)}`;
    }

    return "выбрать период";
  }, [dateRange?.from, dateRange?.to]);

  function handleSelectDay(date: Date) {
    const selectedKey = toDateKey(date);
    const from = dateRange?.from;
    const to = dateRange?.to;

    /**
     * Логика выбора диапазона:
     * 1. Если ничего не выбрано — ставим начало.
     * 2. Если начало есть, но конца нет — ставим конец.
     * 3. Если диапазон уже выбран — начинаем новый диапазон.
     */
    if (!from || to) {
      setValue("dateRange", { from: selectedKey, to: undefined });
      return;
    }

    if (selectedKey < from) {
      setValue("dateRange", { from: selectedKey, to: from });
      return;
    }

    setValue("dateRange", { from, to: selectedKey });
  }

  function isSelected(date: Date) {
    const key = toDateKey(date);
    return key === dateRange?.from || key === dateRange?.to;
  }

  function isInRange(date: Date) {
    const key = toDateKey(date);

    if (!dateRange?.from || !dateRange?.to) {
      return false;
    }

    return key >= dateRange.from && key <= dateRange.to;
  }

  function isCurrentMonth(date: Date) {
    return date.getMonth() === viewDate.getMonth();
  }

  function goToPrevMonth() {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  }

  function goToNextMonth() {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  }

  function applyAndClose() {
    setIsOpen(false);
  }

  function clearDateRange() {
    setValue("dateRange", {});
  }

  return (
    <Popover.Root open={isOpen} onOpenChange={setIsOpen}>
      <Popover.Trigger asChild>
        <button type="button" className="date-filter-trigger">
          <CalendarIcon />
          <span>{buttonLabel}</span>
        </button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content className="date-popover" sideOffset={8} align="start">
          <div className="calendar-header">
            <button type="button" onClick={goToPrevMonth} aria-label="Предыдущий месяц">
              ‹
            </button>

            <strong>{title}</strong>

            <button type="button" onClick={goToNextMonth} aria-label="Следующий месяц">
              ›
            </button>
          </div>

          <div className="calendar-weekdays">
            <span>пн</span>
            <span>вт</span>
            <span>ср</span>
            <span>чт</span>
            <span>пт</span>
            <span>сб</span>
            <span>вс</span>
          </div>

          <div className="calendar-grid">
            {cells.map((date) => {
              const key = toDateKey(date);

              return (
                <button
                  key={key}
                  type="button"
                  className={[
                    "calendar-day",
                    !isCurrentMonth(date) ? "calendar-day-muted" : "",
                    isInRange(date) ? "calendar-day-in-range" : "",
                    isSelected(date) ? "calendar-day-selected" : "",
                  ].join(" ")}
                  onClick={() => handleSelectDay(date)}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>

          <div className="calendar-actions">
            <button type="button" onClick={clearDateRange}>
              очистить
            </button>

            <button type="button" className="apply-button" onClick={applyAndClose}>
              применить
            </button>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
