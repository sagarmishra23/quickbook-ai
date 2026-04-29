import { create } from 'zustand';

export const useStore = create((set) => ({
  focusedObject: null,
  hoveredObject: null,
  menuOpen: false,
  guideTopic: 'start',
  playerPosition: [0, 0, 12],
  playerMoving: false,
  basketballActive: false,
  basketballScore: 0,
  basketballThrowToken: 0,
  gameState: 'gateway', // 'gateway' | 'isekai'
  visitedObjects: [],
  
  // Actions
  setFocusedObject: (id) =>
    set((state) => ({
      focusedObject: id,
      visitedObjects: id && !state.visitedObjects.includes(id)
        ? [...state.visitedObjects, id]
        : state.visitedObjects,
    })),
  setHoveredObject: (id) => set({ hoveredObject: id }),
  setGameState: (state) => set({ gameState: state }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  setGuideTopic: (guideTopic) => set({ guideTopic }),
  setPlayerPosition: (playerPosition) => set({ playerPosition }),
  setPlayerMoving: (playerMoving) => set({ playerMoving }),
  setBasketballActive: (basketballActive) => set({ basketballActive }),
  requestBasketballThrow: () =>
    set((state) => ({ basketballThrowToken: state.basketballThrowToken + 1 })),
  addBasketballScore: () =>
    set((state) => ({ basketballScore: state.basketballScore + 1 })),
  resetBasketballScore: () => set({ basketballScore: 0 }),
  resetExploration: () =>
    set({
      focusedObject: null,
      hoveredObject: null,
      menuOpen: false,
      guideTopic: 'start',
      playerPosition: [0, 0, 12],
      playerMoving: false,
      basketballActive: false,
      basketballScore: 0,
      basketballThrowToken: 0,
      visitedObjects: [],
    }),
}));
