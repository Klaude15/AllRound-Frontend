import useApiRequest from "@/hooks/useApiRequest";
import { sphereApi } from "@/reactquery/apiClients";
import { useQuery } from "@tanstack/react-query";

export default function useGetSpheres(favorites?: boolean) {
    const apiRequest = useApiRequest();

    return useQuery({
        queryKey: ["spheres", favorites],
        queryFn: async () => {
            return await apiRequest(() => {
                return sphereApi.sphereGet({ favorites });
            });
        },
    });
}
