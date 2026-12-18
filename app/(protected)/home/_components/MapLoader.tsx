"use client";

import dynamic from "next/dynamic";
import { Location } from "../_types/Location";

const GoogleMap = dynamic(() => import("./LocationMap"), {
    ssr: false,
    loading: () => <div className="w-full h-full animate-pulse bg-muted rounded-lg" />,
});

type Props = {
    onLocationSelect: (location: Location) => void;
};

export default function MapLoader({ onLocationSelect }: Props) {
    return (
        <div className="h-100 min-w-0 overflow-hidden rounded-lg">
            <GoogleMap onLocationSelect={onLocationSelect} />
        </div>
    );
}
