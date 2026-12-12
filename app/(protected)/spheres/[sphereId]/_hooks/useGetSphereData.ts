import useApiRequest from "@/hooks/useApiRequest";
import { sphereApi } from "@/reactquery/apiClients";
import { useQuery } from "@tanstack/react-query";

export default function useGetSphereData(sphereId: number) {
    const apiRequest = useApiRequest();

    return useQuery({
        queryKey: ["spheres", sphereId, "data"],
        queryFn: async () => {
            return await apiRequest(() => {
                return sphereApi.sphereSphereIdGet({
                    sphereId,
                });
            });
        },
        enabled: !!sphereId,
    });
}
