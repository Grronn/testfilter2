import * as Select from "@radix-ui/react-select";
import { CheckIcon, ChevronDownIcon } from "@radix-ui/react-icons";
import { Controller, type Control } from "react-hook-form";

import type { FilterFormValues, SummaryType } from "./types";

type SummaryTypeSelectProps = {
  control: Control<FilterFormValues>;
};

type Option = {
  value: SummaryType;
  label: string;
};

const options: Option[] = [
  { value: "all", label: "все" },
  { value: "active", label: "активные" },
  { value: "completed", label: "завершенные" },
  { value: "problem", label: "проблемные" },
];

export function SummaryTypeSelect({ control }: SummaryTypeSelectProps) {
  return (
    <Controller
      control={control}
      name="summaryType"
      render={({ field }) => (
        <Select.Root value={field.value} onValueChange={field.onChange}>
          <Select.Trigger className="top-select-trigger" aria-label="Тип сводок">
            <Select.Value placeholder="все" />
            <Select.Icon>
              <ChevronDownIcon />
            </Select.Icon>
          </Select.Trigger>

          <Select.Portal>
            <Select.Content className="top-select-content" position="popper" sideOffset={6}>
              <Select.Viewport>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      )}
    />
  );
}

type SelectItemProps = {
  value: SummaryType;
  children: React.ReactNode;
};

function SelectItem({ value, children }: SelectItemProps) {
  return (
    <Select.Item value={value} className="top-select-item">
      <Select.ItemText>{children}</Select.ItemText>
      <Select.ItemIndicator>
        <CheckIcon />
      </Select.ItemIndicator>
    </Select.Item>
  );
}
