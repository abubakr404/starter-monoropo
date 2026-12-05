"use client";

import * as React from "react";

export type UiDirection = "ltr" | "rtl";

const DirectionContext = React.createContext<UiDirection>("ltr");

export function DirectionProvider({
  direction = "ltr",
  children,
}: {
  direction?: UiDirection;
  children: React.ReactNode;
}) {
  return (
    <DirectionContext.Provider value={direction}>
      <div dir={direction} className="contents">
        {children}
      </div>
    </DirectionContext.Provider>
  );
}

export function useDirection(): UiDirection {
  return React.useContext(DirectionContext);
}
