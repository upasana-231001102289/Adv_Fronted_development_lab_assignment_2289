
import { createSlice } from "@reduxjs/toolkit";

const getSession = () => {
  try {
    return JSON.parse(sessionStorage.getItem("user"));
  } catch {
    return null;
  }
};

const authSlice = createSlice({
  name: "auth",

  initialState: {
    user: getSession(),
    isAuthenticated: !!getSession(),
  },

  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },

    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;
