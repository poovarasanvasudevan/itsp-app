import {create} from "zustand/react";


export const useDrawerState = create((set) => ({
    open: false,
    setOpen: (open: boolean) => set({open: open}),
}))