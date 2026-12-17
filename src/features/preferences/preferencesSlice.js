
import { createSlice } from "@reduxjs/toolkit";

const loadPreferences = () => {
  try {
    return JSON.parse(
      localStorage.getItem("preferences")
    ) || {
      search: "",
      category: "all",
      sort: "default",
    };
  } catch {
    return {
      search: "",
      category: "all",
      sort: "default",
    };
  }
};

const preferencesSlice = createSlice({
  name: "preferences",

  initialState: loadPreferences(),

  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },

    setCategory: (state, action) => {
      state.category = action.payload;
    },

    setSort: (state, action) => {
      state.sort = action.payload;
    },

    resetPreferences: () => ({
      search: "",
      category: "all",
      sort: "default",
    }),
  },
});

export const {
  setSearch,
  setCategory,
  setSort,
  resetPreferences,
} = preferencesSlice.actions;

export default preferencesSlice.reducer;
