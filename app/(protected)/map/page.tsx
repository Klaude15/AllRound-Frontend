import WorldMap from "@/app/(protected)/map/_components/WorldMap";
import { WrenchIcon } from "lucide-react";
import MapLoader from "./_components/MapLoader";

export default function MapPage() {

    return (
        <main className="p-6 w-screen h-screen flex flex-col gap-4">
            <h1 className="text-2xl font-bold mb-4">
                Sphere Map
            </h1>

            <MapLoader />
        </main>
    );
}
