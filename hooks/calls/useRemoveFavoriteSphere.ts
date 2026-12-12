import useApiRequest from "@/hooks/useApiRequest";
import { favoriteSphereApi } from "@/reactquery/apiClients";
import { useMutation } from "@tanstack/react-query";

export default function useRemoveFavoriteSphere(sphereId: number) {
    const apiRequest = useApiRequest();

    return useMutation({
        mutationFn: async () => {
            return await apiRequest(() => {
                return favoriteSphereApi.favoritesDelete({
                    removeFavoriteSphereRequest: { sphereId },
                });
            });
        },
    });
}
