import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { summariesMock, type Summary } from "../../mock/mockData";
import type { SummaryType } from "../../components/filters/types";

type SummaryApiFilters = {
  summaryType: SummaryType;
  dateFrom?: string;
  dateTo?: string;
  plotIds: string[];
  societyIds: string[];
};

/**
 * Пока здесь имитация запроса к серверу.
 * Потом можно заменить содержимое thunk на axios/fetch.
 */
export const fetchSummaries = createAsyncThunk(
  "summaries/fetchSummaries",
  async (filters: SummaryApiFilters) => {
    console.log("Фильтры, которые ушли бы на сервер:", filters);

    await new Promise((resolve) => setTimeout(resolve, 300));

    let result = [...summariesMock];

    if (filters.summaryType !== "all") {
      result = result.filter((summary) => summary.status === filters.summaryType);
    }

    if (filters.societyIds.length > 0) {
      result = result.filter((summary) => filters.societyIds.includes(summary.societyId));
    }

    if (filters.plotIds.length > 0) {
      result = result.filter((summary) =>
        summary.plotIds.some((plotId) => filters.plotIds.includes(plotId))
      );
    }

    if (filters.dateFrom) {
      result = result.filter((summary) => summary.date >= filters.dateFrom!);
    }

    if (filters.dateTo) {
      result = result.filter((summary) => summary.date <= filters.dateTo!);
    }

    return result;
  }
);

type SummariesState = {
  items: Summary[];
  isLoading: boolean;
};

const initialState: SummariesState = {
  items: [],
  isLoading: false,
};

const summariesSlice = createSlice({
  name: "summaries",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSummaries.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchSummaries.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchSummaries.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export default summariesSlice.reducer;
