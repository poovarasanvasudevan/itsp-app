import {Drawer, DrawerHeader, Layout, LayoutContent} from "@astryxdesign/core";
import {Text} from "@astryxdesign/core/Text";
import {useDrawerState} from "../state/useDrawerState.ts";


export const AppShortcutDrawer = () => {
    const {open, setOpen} = useDrawerState()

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
                        <Text type="body">
                            The page behind this non-modal drawer stays interactive.
                        </Text>
                    </LayoutContent>
                }
            />
        </Drawer>
    )
}