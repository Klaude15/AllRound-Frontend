import { Folder, Globe, Orbit } from "lucide-react";
import { CreateEmptyDialog } from "./CreateEmptyDialog";
import CreateSphereButton from "./CreateSphereButton";
import { CreateFromFolderDialog } from "./CreateFromFolderDialog";
import { useRouter } from "next/navigation";
import useCreateSphere from "../_hooks/useCreateSphere";
import { CreateSphereRequest } from "@/api";
import { toast } from "sonner";
import { Location } from "../_types/Location";

export default function CreateSphere() {
    const router = useRouter();
    const { mutate: createSphereFn, error } = useCreateSphere();

    const handleCreateEmptySphere = (name: string, location?: Location) => {
        const request: CreateSphereRequest = {
            name: name,
            location: location
                ? {
                      //TODO cleanup
                      longitude: location.lng,
                      latitude: location.lat,
                  }
                : undefined,
        };

        createSphereFn(request, {
            onSuccess: (result) => {
                router.push("/spheres/" + result.sphereId!);
            },
            onError: () => {
                toast.error(error?.message);
            },
        });
    };

    return (
        <div className="flex flex-col h-full items-center">
            <h1 className="mt-20 text-4xl">Create your next Sphere</h1>
            <div className="flex items-center justify-between px-30 w-full h-full">
                <CreateEmptyDialog
                    render={
                        <CreateSphereButton className="z-10">
                            <Orbit className="absolute inset-0 m-auto size-32 opacity-20" />
                            Empty Sphere
                        </CreateSphereButton>
                    }
                    onSubmit={handleCreateEmptySphere}
                />
                <CreateFromFolderDialog
                    render={
                        <CreateSphereButton className="hover:bg-primary2 z-0">
                            <Folder className="absolute inset-0 m-auto size-32 opacity-20" />
                            From Folder
                        </CreateSphereButton>
                    }
                />
                <CreateSphereButton>
                    <Globe className="absolute inset-0 m-auto size-32 opacity-20" />
                    Copy Sphere
                </CreateSphereButton>
            </div>
        </div>
    );
}
