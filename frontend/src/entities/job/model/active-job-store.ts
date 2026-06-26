import { create } from 'zustand'

type ActiveJobState = {
  activeJobId: string | null
  setActiveJobId: (id: string | null) => void
}

export const useActiveJobStore = create<ActiveJobState>((set) => ({
  activeJobId: null,
  setActiveJobId: (id) => set({ activeJobId: id }),
}))
