import * as stylex from '@stylexjs/stylex'
import { HStack, VStack } from "@astryxdesign/core/Layout";

import { Icon } from "@astryxdesign/core/Icon";
import { Text } from "@astryxdesign/core/Text";
import {
    ReceiptText, House, Ticket, FolderDotIcon,
    CircleUserRoundIcon,
    Database, UsersRound, Settings, CircleHelp, Bug, FilePen, Ellipsis,
    MonitorPc, Rocket, LucideBookOpenText, LucideShoppingCart,
    ChartNoAxesCombined, Zap
} from "lucide-react";
import { Spinner } from '@astryxdesign/core/Spinner'
import logo from '../../assets/brand.svg'
import { AppCommandMenu } from "../../component/AppCommandMenu.tsx";
import { MoreMenu } from "@astryxdesign/core";
import { AppShortcutDrawer } from "../../component/AppShortcurtDrawer.tsx";
import { useDrawerState } from "../../state/useDrawerState.ts";

const overrides = stylex.create({
    icon: {
        alignItems: 'center',
        padding: 8,
        gap: 4,
        cursor: 'pointer',
        backgroundColor: {
            default: 'var(--color-background-surface)',
            ':hover': "var(--color-overlay-hover) !important",
        },
        borderRadius: 8,
        width: '100%'
    },
    iconText: { fontSize: "12px !important", textAlign: 'center' },
    navbar: {
        height: '100%',
        width: '80px',
        backgroundColor: {
            default: 'var(--color-background-surface)'
        },
        gap: 2,
        paddingLeft: 8,
        paddingRight: 8,
        paddingTop: 16, paddingBottom: 8,
        alignItems: 'center',
    },
    base: {
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--color-background-body)',
    },
})

const navMenu = [
    { text: 'Home', link: '/', icon: House },
    { text: 'Tickets', link: '/', icon: Ticket },
    { text: 'Project', link: '/', icon: FolderDotIcon },
    { text: 'CMDB', link: '/', icon: Database },
    { text: 'Users', link: '/', icon: UsersRound },
    { text: 'Contract', link: '/', icon: ReceiptText },
    { text: 'Problem', link: '/', icon: Bug },
    { text: 'Change', link: '/', icon: FilePen },

]

const extraMenus = [
    { text: 'Assets Management', link: '/', icon: MonitorPc },
    { text: 'Release Management', link: '/', icon: Rocket },
    { text: 'Knowledge Base', link: '/', icon: LucideBookOpenText },
    { text: 'Purchase', link: '/', icon: LucideShoppingCart },
    { text: 'Reports', link: '/', icon: ChartNoAxesCombined },
]

const footerMenu = [
    { text: "Shortcut", link: '/', icon: Zap },
    { text: 'Help', link: '/', icon: CircleHelp },
    { text: 'Settings', link: '/', icon: Settings },
    { text: 'Account', link: '/', icon: CircleUserRoundIcon },
]

export const HomePage = () => {
    const { setOpen } = useDrawerState()

    const onMenuClick = (menu) => {
        console.log(menu)
        if (menu.text === "Shortcut") {
            setOpen(true)
        }
    }

    return (
        <>
            <HStack xstyle={overrides.base}>
                <VStack xstyle={overrides.navbar}>
                    <img src={logo} width={36} height={36} alt="logo" />
                    <div style={{ height: 16 }} />
                    {navMenu.map((item, index) => {
                        return (
                            <VStack onClick={() => onMenuClick(item)} xstyle={overrides.icon} key={index}>
                                <Icon icon={item.icon} size={"md"} />
                                <Text display={'block'} weight={"medium"}
                                    xstyle={overrides.iconText}
                                >{item.text}</Text>
                            </VStack>
                        )
                    })}
                    <div style={{ height: 8 }} />
                    <MoreMenu
                        icon={<Icon icon={Ellipsis} size={"md"} />}
                        placement={"end"}
                        items={extraMenus.map((item) => ({
                            label: item.text,
                            icon: item.icon
                        }))}
                    />

                    <div style={{ flex: 1 }}></div>
                    {footerMenu.map((item, index) => {
                        return (
                            <VStack onClick={() => onMenuClick(item)} xstyle={overrides.icon} key={index}>
                                <Icon icon={item.icon} size={"md"} />
                                <Text display={'block'} weight={"medium"}
                                    xstyle={overrides.iconText}
                                >{item.text}</Text>
                            </VStack>
                        )
                    })}
                </VStack>

                <Spinner />
            </HStack>
            <AppCommandMenu />
            <AppShortcutDrawer />
        </>
    )
}