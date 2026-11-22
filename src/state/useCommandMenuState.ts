import {create} from "zustand/react";


export const useCommandMenuState = create(() => ({
    open: false,
    setOpen: () => ({ open: true }),
    close: () => ({ open: false }),
    toggle: () => ({ open: (state) => !state.open}),
}))