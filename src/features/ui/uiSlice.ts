import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ModalId } from '../../types/common';

interface UIState {
  activeModal: ModalId;
  darkMode: boolean;
  sidebarCollapsed: boolean;
}

const initialState: UIState = {
  activeModal: null,
  darkMode: false,
  sidebarCollapsed: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openModal: (state, action: PayloadAction<ModalId>) => {
      state.activeModal = action.payload;
    },
    closeModal: (state) => {
      state.activeModal = null;
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
    setDarkMode: (state, action: PayloadAction<boolean>) => {
      state.darkMode = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
  },
});

export const {
  openModal,
  closeModal,
  toggleDarkMode,
  setDarkMode,
  toggleSidebar,
} = uiSlice.actions;
export default uiSlice.reducer;
