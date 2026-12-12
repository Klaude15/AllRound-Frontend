"use client";

import dynamic from "next/dynamic";

const GoogleMap = dynamic(
  () => import("./WorldMap"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full animate-pulse bg-muted rounded-lg" />
    ),
  }
);

export default function MapLoader() {
  return (
    <div className="w-full h-150 rounded-lg overflow-hidden">
      <GoogleMap />
    </div>
  );
}