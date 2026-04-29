import React, { createContext, useState, useContext } from 'react';

const CursorContext = createContext();

export function CursorProvider({ children }) {
  const [cursorState, setCursorState] = useState('default'); // 'default' | 'view'
  const [cursorLabel, setCursorLabel] = useState('VIEW');

  return (
    <CursorContext.Provider value={{ cursorState, setCursorState, cursorLabel, setCursorLabel }}>
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  return useContext(CursorContext);
}
