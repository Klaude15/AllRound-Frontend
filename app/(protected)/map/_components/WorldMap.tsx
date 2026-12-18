"use client";

import { useCallback, useEffect, useState } from "react";
import { AdvancedMarker, APIProvider, Map, MapEvent, Pin } from "@vis.gl/react-google-maps";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { ViewportBounds } from "../_types/ViewportBounds";
import useGetSphereLocations from "../_hooks/useGetSphereLocations";
import { useRouter } from "next/navigation";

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

    const [askingLocation, setAskingLocation] = useState(false);
    const [locationStatus, setLocationStatus] = useState<"idle" | "loading" | "error">("idle");

    const [rememberChoice, setRememberChoice] = useState(false);

    const [bounds, setBounds] = useState<ViewportBounds | null>(null);

    const { data } = useGetSphereLocations(bounds);     
    const router = useRouter();

    const handleMapIdle = (event: MapEvent) => {
        const bounds = event.map.getBounds();

        if (!bounds) return;

        const northEast = bounds.getNorthEast();
        const southWest = bounds.getSouthWest();

        setBounds({
            north: northEast.lat(),
            east: northEast.lng(),
            south: southWest.lat(),
            west: southWest.lng(),
        });
    };

    const requestLocation = useCallback(() => {
        if (!navigator.geolocation) {
            toast.error("Cannot access location, using default point", {
                position: "top-center",
            });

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
                setAskingLocation(false);
            },
            () => {
                setLocationStatus("error");
                toast.error("Cannot access location, using default point", {
                    position: "top-center",
                });
            },
            {
                enableHighAccuracy: false,
                timeout: 10000,
                maximumAge: 60000,
            }
        );
    }, []);

    useEffect(() => {
        if (point) return;

        const preference = localStorage.getItem("autoGetLocation");

        if (preference === null) {
            setAskingLocation(true);
        } else if (preference === "true") {
            requestLocation();
        }
    }, [point, requestLocation]);

    const handleApproveLocationRequest = () => {
        if (rememberChoice) {
            localStorage.setItem("autoGetLocation", "true");
        }

        requestLocation();
        setAskingLocation(false);
    };

    const handleDenyLocationRequest = () => {
        if (rememberChoice) {
            localStorage.setItem("autoGetLocation", "false");
        }

        setAskingLocation(false);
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
                    onIdle={handleMapIdle}
                >
                    {data?.locations?.map((sphere) => (
                        <AdvancedMarker 
                            key={sphere.id}
                            position={{
                                lat: sphere.lat,
                                lng: sphere.lng
                            }}
                            title={sphere.name}
                            onClick={() => {
                                router.push("/spheres/"+sphere.id+"?name="+sphere.name)
                            }}
                        >
                            <Pin background="#973C00" borderColor="#702D00" glyphColor="#ffffff" />
                        </AdvancedMarker>
                ))}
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
                                onClick={handleApproveLocationRequest}
                                className="mt-3 rounded-md bg-primary px-4 py-2"
                            >
                                Use my location
                            </Button>

                            <Button
                                onClick={handleDenyLocationRequest}
                                variant={"destructive"}
                                disabled={locationStatus === "loading"}
                                className="mt-3 rounded-md bg-primary px-4 py-2"
                            >
                                Do not use my location
                            </Button>
                        </div>
                        <div className="flex flex-row items-center gap-2 mt-2">
                            <Checkbox
                                checked={rememberChoice}
                                onCheckedChange={(checked) => setRememberChoice(checked)}
                            />
                            <p className="text-sm">Remember my decision for the future</p>
                        </div>
                    </div>
                )}
            </div>
        </APIProvider>
    );
}
