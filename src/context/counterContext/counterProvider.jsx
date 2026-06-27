import React, { useState, useMemo, useCallback } from "react";
import { CounterContext } from "./counterContext";

export const CounterProvider = ({ children }) => {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  const decrement = useCallback(() => {
    setCount((prev) => prev - 1);
  }, []);

  const value = useMemo(() => {
    return { count, increment, decrement };
  }, [count, increment, decrement]);

  return (
    <CounterContext.Provider value={value}>
      {children}
    </CounterContext.Provider>
  );
};