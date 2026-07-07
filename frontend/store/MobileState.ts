import { create } from "zustand";

interface MobileStates {
  MenuClick: Boolean;
  setMenuClick: () => void;
}

export const UseMobileStates = create<MobileStates>((set) => ({
  MenuClick: false,
  setMenuClick: () =>
    set((state) => {
      return { MenuClick: !state.MenuClick };
    }),
}));
