"use client";

import { AdvancedMarker, APIProvider, Map, MapMouseEvent, Pin } from "@vis.gl/react-google-maps";
import { useState } from "react";
import { Location } from "../_types/Location";

type Props = {
    onLocationSelect: (location: Location) => void;
};

export default function LocationMap({ onLocationSelect }: Props) {
    const [locationSelected, setLocationSelected] = useState<Location | null>(null);

    const handleMapClick = (event: MapMouseEvent) => {
        const latLng = event.detail.latLng;

        if (!latLng) return;

        setLocationSelected(latLng);

        onLocationSelect({
            lat: latLng.lat,
            lng: latLng.lng,
        });
    };

    return (
        <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!} version="beta">
            <div className="relative w-full h-full">
                <Map
                    defaultCenter={{ lat: 46.7712, lng: 23.6236 }}
                    defaultZoom={13}
                    mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID_DEFAULT!}
                    colorScheme="DARK"
                    mapTypeId="roadmap"
                    streetViewControl={false}
                    mapTypeControl={false}
                    rotateControl={false}
                    fullscreenControl={true}
                    className="w-full h-full"
                    clickableIcons={false}
                    onClick={handleMapClick}
                >
                    {locationSelected && (
                        <AdvancedMarker position={locationSelected}>
                            <Pin background="#973C00" glyphColor="#ffffff" />
                        </AdvancedMarker>
                    )}
                </Map>
            </div>
        </APIProvider>
    );
}
