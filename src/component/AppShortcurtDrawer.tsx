import {Drawer, DrawerHeader, Layout, LayoutContent, Icon} from "@astryxdesign/core";
import {Text} from "@astryxdesign/core/Text";
import {useDrawerState} from "../state/useDrawerState.ts";
import {
    Briefcase,
    Bug,
    Cable, Construction,
    FileText,
    Lightbulb,
    Rocket,
    ShoppingCart,
    Speaker,
    TriangleExclamationPoint
} from "lucide-react";
import {HStack, VStack} from "@astryxdesign/core/Layout";


export const AppShortcutDrawer = () => {
    const {open, setOpen} = useDrawerState()
    const quickActionMenu = [
        {
            title: "Create New",
            items: [
                {title: "Incident", icon: TriangleExclamationPoint, color:'red'},
                {title: "Problem", icon: Bug, color:'green'},
                {title: "Change", icon: Cable, color:"teal"},
                {title: "Project", icon: Briefcase, color:'orange'},
                {title: "Release", icon: Rocket, color:'indigo'},
                {title: "Solution", icon: Lightbulb, color: 'green'},
                {title: "Maintenance", icon: Construction, color: 'red'},
                {title: "Announcement", icon: Speaker, color: 'deep-orange'},
                {title: "Contract", icon: FileText, color: 'green'},
                {title: "Purchase Request", icon: ShoppingCart, color: 'magenta'},
            ]
        }
    ]

    return (
        <Drawer
            isOpen={open}
            onOpenChange={setOpen}
            label="Inspector">
            <Layout
                header={
                    <DrawerHeader title="Shortcut" onOpenChange={setOpen}/>
                }
                content={
                    <LayoutContent>

                        <VStack>
                            {quickActionMenu.map(x => (
                                <VStack>
                                    <Text type="large">{x.title}</Text>
                                    {x.items.map(x1 => (
                                        <HStack gap={2} padding={1} style={{ cursor:'pointer'}}>
                                            <Icon icon={x1.icon} style={{color: x1.color}}/>
                                            <Text type={"body"}>{x1.title}</Text>
                                        </HStack>
                                    ))}
                                </VStack>
                            ))}
                        </VStack>
                    </LayoutContent>
                }
            />
        </Drawer>
    )
}