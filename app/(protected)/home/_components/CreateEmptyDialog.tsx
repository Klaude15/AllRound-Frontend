import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ReactElement, useState } from "react";
import MapLoader from "./MapLoader";
import { Location } from "../_types/Location";

type CreateEmptyDialogProps = {
    render?: ReactElement | undefined;
    onSubmit: (name: string, location?: Location) => void;
};

export function CreateEmptyDialog({ render, onSubmit }: CreateEmptyDialogProps) {
    const [location, setLocation] = useState<Location | null>(null);

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const name = formData.get("sphereName") as string;

        onSubmit(name, location ? location : undefined);
    }

    function handleSelectLocation(location: Location) {
        setLocation(location);
    }

    return (
        <Dialog>
            <DialogTrigger render={render} />
            <DialogContent className="w-[90vw] max-w-5xl">
                <div className="grid grid-cols-2 gap-6">
                    <form onSubmit={handleSubmit} className="flex flex-col justify-between">
                        <div>
                            <DialogHeader>
                                <DialogTitle>Create new Sphere</DialogTitle>
                                <DialogDescription>
                                    Name your new Sphere and optionally select a location.
                                </DialogDescription>
                            </DialogHeader>

                            <FieldGroup className="mt-4">
                                <Field>
                                    <Label htmlFor="sphereName">Name</Label>
                                    <Input
                                        id="sphereName"
                                        name="sphereName"
                                        placeholder="New Sphere"
                                        required
                                    />
                                </Field>
                            </FieldGroup>
                        </div>
                        {location && (
                            <div>
                                <p>Lat:{location.lat}</p>
                                <p>Lng:{location.lng}</p>
                            </div>
                        )}

                        <DialogFooter className="mt-6">
                            <DialogClose render={<Button variant="outline">Cancel</Button>} />
                            <Button type="submit">Confirm</Button>
                        </DialogFooter>
                    </form>

                    <MapLoader onLocationSelect={handleSelectLocation} />
                </div>
            </DialogContent>
        </Dialog>
    );
}
