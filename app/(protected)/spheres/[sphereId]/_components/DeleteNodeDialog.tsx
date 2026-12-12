import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import useDeleteNode from "../_hooks/useDeleteNode";

type DeleteNodeDialogProps = {
    show: boolean;
    setShow: (value: boolean) => void;
    sphereId: number;
    nodeId?: number;
    isFolder?: boolean;
    onDeleteSuccess: (deletedNodeId: number) => void;
};

export default function DeleteNodeDialog({
    show,
    setShow,
    sphereId,
    nodeId,
    isFolder,
    onDeleteSuccess,
}: DeleteNodeDialogProps) {
    const { mutate, status, reset: resetMutationState } = useDeleteNode(sphereId);

    const handleDelete = () => {
        if (nodeId !== undefined) {
            mutate(
                { nodeId },
                {
                    onSuccess: () => {
                        onDeleteSuccess(nodeId);
                        setShow(false);
                        resetMutationState();
                    },
                }
            );
        }
    };

    return (
        <Dialog open={show} onOpenChange={setShow}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Are you sure?</DialogTitle>
                    <DialogDescription>
                        This action cannot be undone.
                        {isFolder === true && (
                            <>
                                <br />
                                This will also delete all child files and folders.
                            </>
                        )}
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button
                        variant={"destructive"}
                        onClick={handleDelete}
                        disabled={status != "idle"}
                    >
                        {status == "idle" && (
                            <>Delete {isFolder === true ? "folder" : "file"}</>
                        )}
                        {status != "idle" && <>Deleting ...</>}
                    </Button>
                    <DialogClose render={<Button variant="outline">Cancel</Button>} />
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
