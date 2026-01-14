"use client";

import { useEffect } from "react";
import { registerServiceWorker } from "../register-sw";

export default function RootLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  
  useEffect(() => {
    registerServiceWorker();
  }, []);

  return (
    <>{children}</>
  );
}