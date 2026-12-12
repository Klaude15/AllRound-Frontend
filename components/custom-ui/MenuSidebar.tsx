import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";
import { useState } from "react";
import {
    ChevronDown,
    ChevronUp,
    EyeDashed,
    HomeIcon,
    LockKeyhole,
    LogOut,
    LucideIcon,
    Orbit,
    SaveCheck,
    StarIcon,
    User,
} from "lucide-react";
import { Label } from "../ui/label";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import useLogout from "@/app/(public)/auth/_hooks/useLogout";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import GlobeScene from "@/app/(public)/auth/_components/GlobeScene";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import useGetUserData from "@/hooks/calls/useGetUserData";

type MenuButtonProps = {
    label: string;
    icon: LucideIcon;
    className: string;
};

function MenuButton({
    label,
    icon: Icon,
    className,
    ...props
}: MenuButtonProps & ButtonPrimitive.Props) {
    return (
        <Button className="group/menuButton cursor-pointer" variant="outline" {...props}>
            <div
                className={cn(
                    " flex flex-row items-center overflow-hidden",
                    "w-full max-w-full",
                    "transition-[max-width] duration-300",
                    className
                )}
            >
                <p className="flex-1 text-start whitespace-nowrap">{label}</p>
                <Icon />
            </div>
        </Button>
    );
}

export function MenuSidebar() {
    const { mutate: logoutFn } = useLogout();

    const [openSpheres, setIsOpenSpheres] = useState(true);
    const [openAccount, setIsOpenAccount] = useState(true);

    const { data } = useGetUserData();

    const router = useRouter();

    const onLogout = () => {
        logoutFn();
        router.push("/auth");
    };

    const onHome = () => {
        router.push("/home");
    };

    const onMySpheres = () => {
        router.push("/spheres");
    };

    const onMyFavoriteSpheres = () => {
        const params = new URLSearchParams({ favorites: "true" });
        router.push(`/spheres?${params.toString()}`);
    };

    const onMapView = () => {
        router.push("/map");
    };

    return (
        <Sidebar>
            <SidebarHeader className="flex flex-row items-center">
                <Button className="py-5 w-full cursor-pointer" variant={"ghost"}>
                    <Avatar>
                        <AvatarFallback>{data?.userInfo?.username?.at(0)}</AvatarFallback>
                    </Avatar>
                    <Label className="cursor-pointer">{data?.userInfo?.username}</Label>
                </Button>
            </SidebarHeader>
            <SidebarContent>
                <Separator />
                <SidebarGroup className="items-center">
                    <Button className="w-max cursor-pointer" onClick={onHome}>
                        <HomeIcon />
                    </Button>
                </SidebarGroup>
                <SidebarGroup>
                    <Collapsible
                        open={openSpheres}
                        onOpenChange={setIsOpenSpheres}
                        className="flex w-full flex-col gap-2"
                    >
                        <div className="flex items-center justify-between gap-4 px-4">
                            <h4 className="text-sm font-semibold text-primary">Spheres</h4>
                            <CollapsibleTrigger
                                render={
                                    <Button variant="ghost" size="icon" className="size-8">
                                        {openSpheres && (
                                            <>
                                                <ChevronUp className="text-primary" />
                                                <span className="sr-only">Toggle details</span>
                                            </>
                                        )}
                                        {!openSpheres && (
                                            <>
                                                <ChevronDown className="text-primary" />
                                                <span className="sr-only">Toggle details</span>
                                            </>
                                        )}
                                    </Button>
                                }
                            />
                        </div>
                        <CollapsibleContent className="flex flex-col gap-2">
                            <MenuButton
                                label="My Spheres"
                                className="group-hover/menuButton:max-w-26"
                                icon={Orbit}
                                onClick={onMySpheres}
                            />
                            <MenuButton
                                label="Favorites"
                                className="group-hover/menuButton:max-w-21"
                                icon={StarIcon}
                                onClick={onMyFavoriteSpheres}
                            />
                            <MenuButton
                                label="Saved"
                                className="group-hover/menuButton:max-w-16"
                                icon={SaveCheck}
                            />
                        </CollapsibleContent>
                    </Collapsible>
                </SidebarGroup>
                <SidebarGroup>
                    <Collapsible
                        open={openAccount}
                        onOpenChange={setIsOpenAccount}
                        className="flex w-full flex-col gap-2"
                    >
                        <div className="flex items-center justify-between gap-4 px-4">
                            <h4 className="text-sm font-semibold text-primary2">Account</h4>
                            <CollapsibleTrigger
                                render={
                                    <Button variant="ghost" size="icon" className="size-8">
                                        {openAccount && (
                                            <>
                                                <ChevronUp className="text-primary2" />
                                                <span className="sr-only">Toggle details</span>
                                            </>
                                        )}
                                        {!openAccount && (
                                            <>
                                                <ChevronDown className="text-primary2" />
                                                <span className="sr-only">Toggle details</span>
                                            </>
                                        )}
                                    </Button>
                                }
                            />
                        </div>
                        <CollapsibleContent className="flex flex-col gap-2">
                            <MenuButton
                                label="Profile"
                                className="group-hover/menuButton:max-w-16"
                                icon={User}
                            />
                            <MenuButton
                                label="Security"
                                className="group-hover/menuButton:max-w-20"
                                icon={LockKeyhole}
                            />
                            <MenuButton
                                label="Privacy"
                                className="group-hover/menuButton:max-w-18"
                                icon={EyeDashed}
                            />
                        </CollapsibleContent>
                    </Collapsible>
                </SidebarGroup>
                <SidebarGroup className="h-full justify-center items-center">
                    <Tooltip>
                        <TooltipTrigger
                            delay={0}
                            render={
                                <div
                                    className="cursor-pointer relative w-30 h-30 overflow-hidden rounded-full hover:scale-120 transition-all duration-300 border-2"
                                    onClick={onMapView}
                                >
                                    <GlobeScene
                                        animating={true}
                                        withGlobe={true}
                                        withStarfield={false}
                                    />
                                </div>
                            }
                        />
                        <TooltipContent className="bg-accent text-white">
                            <p>To Mapview</p>
                        </TooltipContent>
                    </Tooltip>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
                <Button
                    className="group/logout w-16 cursor-pointer hover:w-full transition-[width] duration-300 overflow-hidden"
                    onClick={onLogout}
                >
                    <LogOut className="ml-3" />

                    <Label
                        className="
                            h-max
                            w-auto
                            opacity-0
                            overflow-hidden
                            cursor-pointer
                            transition-all duration-300
                            group-hover/logout:opacity-100
                        "
                    >
                        Log Out
                    </Label>
                </Button>
            </SidebarFooter>
        </Sidebar>
    );
}
