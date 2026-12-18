import useApiRequest from "@/hooks/useApiRequest";
import { sphereApi } from "@/reactquery/apiClients";
import { useQuery } from "@tanstack/react-query";
import { ViewportBounds } from "../_types/ViewportBounds";

export default function useGetSphereLocations(bounds:ViewportBounds | null) {
    const apiRequest = useApiRequest();

    return useQuery({
        queryKey: ["spheres", "locations", bounds],
        queryFn: async () => {
            if(!bounds) return null;

            return await apiRequest(() => {
                return sphereApi.sphereLocationGet({
                    ...bounds 
                });
            });
        },
        enabled: bounds !== null,
    });
}
