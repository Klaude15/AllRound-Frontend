import useApiRequest from "@/hooks/useApiRequest";
import { favoriteSphereApi } from "@/reactquery/apiClients";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function useRemoveFavoriteSphere(sphereId: number) {
    const queryClient = useQueryClient();
    const apiRequest = useApiRequest();

    return useMutation({
        mutationFn: async () => {
            return await apiRequest(() => {
                return favoriteSphereApi.favoritesDelete({
                    removeFavoriteSphereRequest: { sphereId },
                });
            });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["spheres", sphereId, "data"],
            });
        },
    });
}
