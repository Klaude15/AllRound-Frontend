import useApiRequest from "@/hooks/useApiRequest";
import { userApi } from "@/reactquery/apiClients";
import { useQuery } from "@tanstack/react-query";

export default function useGetUserData() {
    const apiRequest = useApiRequest();

    return useQuery({
        queryKey: ["userData"],
        queryFn: async () => {
            return await apiRequest(() => {
                return userApi.userMeGet();
            });
        },
    });
}
