"use client";

import { useState } from "react";
import { AdvancedMarker, APIProvider, Map, Pin } from "@vis.gl/react-google-maps";
import { Button } from "@/components/ui/button";

type MapPoint = {
    lat: number;
    lng: number;
    altitude: number;
};

type WorldMap3DProps = {
    point?: MapPoint;
};

const DEFAULT_POINT: MapPoint = {
    lat: 46.7712,
    lng: 23.6236,
    altitude: 100,
};

export default function WorldMap({ point }: WorldMap3DProps) {
    const [center, setCenter] = useState<MapPoint>(point ?? DEFAULT_POINT);

    const [askingLocation, setAskingLocation] = useState(true);

    const [locationStatus, setLocationStatus] = useState<"idle" | "loading" | "error">("idle");

    const requestLocation = () => {
        if (!navigator.geolocation) {
            setLocationStatus("error");
            return;
        }

        setLocationStatus("loading");

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setCenter({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                    altitude: 100,
                });

                setLocationStatus("idle");
            },
            () => {
                setLocationStatus("error");
            },
            {
                enableHighAccuracy: false,
                timeout: 10000,
                maximumAge: 60000,
            }
        );
    };

    return (
        <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!} version="beta">
            <div className="relative w-full h-full">
                <Map
                    defaultCenter={center}
                    defaultZoom={13}
                    mapId={process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID_DEFAULT!}
                    colorScheme="DARK"
                    mapTypeId="roadmap"
                    streetViewControl={false}
                    mapTypeControl={false}
                    rotateControl={false}
                    fullscreenControl={true}
                    className="w-full h-full"
                >
                    <AdvancedMarker position={center}>
                        <Pin background="#973C00" glyphColor="#ffffff" />
                    </AdvancedMarker>
                </Map>

                {!point && askingLocation && (
                    <div
                        className="absolute top-4 left-4 z-10
                          rounded-lg bg-background p-4 shadow-lg"
                    >
                        <p className="font-medium">Use your current location?</p>

                        <p className="text-sm text-muted-foreground">
                            Allow location access to center the map around you.
                        </p>

                        <div className="flex flex-row justify-between">
                            <Button
                                onClick={requestLocation}
                                disabled={locationStatus === "loading"}
                                className="mt-3 rounded-md bg-primary px-4 py-2"
                            >
                                {locationStatus === "loading"
                                    ? "Getting location..."
                                    : "Use my location"}
                            </Button>

                            <Button
                                onClick={() => setAskingLocation(false)}
                                variant={"destructive"}
                                disabled={locationStatus === "loading"}
                                className="mt-3 rounded-md bg-primary px-4 py-2"
                            >
                                Cancel
                            </Button>
                        </div>

                        {locationStatus === "error" && (
                            <p className="mt-2 text-sm text-destructive">
                                Could not access your location. Using the default location instead.
                            </p>
                        )}
                    </div>
                )}
            </div>
        </APIProvider>
    );
}
