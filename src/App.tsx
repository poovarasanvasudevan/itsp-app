import {AppRouter} from "./core/AppRouter.tsx";
import {Theme} from '@astryxdesign/core/theme';
import {themes, defaultThemeSlug} from './astryx-themes';

function App() {
    return (
        <Theme theme={themes[defaultThemeSlug]} mode={"light"}>
            <AppRouter/>
        </Theme>
    )
}

export default App
