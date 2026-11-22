import {CommandPalette, createStaticSource} from "@astryxdesign/core";
import {useMemo} from "react";
import {useCommandMenuState} from "../state/useCommandMenuState.ts";


export const AppCommandMenu = () => {
    const source = useMemo(
        () =>
            createStaticSource([
                {id: 'home', label: 'Home', auxiliaryData: {group: 'Navigation'}},
                {
                    id: 'settings',
                    label: 'Settings',
                    auxiliaryData: {group: 'Navigation'},
                },
                {id: 'new-file', label: 'New File', auxiliaryData: {group: 'Actions'}},
                {id: 'save', label: 'Save', auxiliaryData: {group: 'Actions'}},
            ]),
        [],
    );

    const { open ,  close } = useCommandMenuState()

    return (
        <CommandPalette
            isOpen={open}
            onOpenChange={() => {
                close();
            }}
            searchSource={source}
        />
    )
}