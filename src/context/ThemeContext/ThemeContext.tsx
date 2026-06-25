import { ReactNode, useEffect, useState } from 'react';

import {
    createTheme,
    ThemeProvider as MuiTheme,
    ThemeOptions,
} from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

import { useTranslation } from 'react-i18next';

import { Main } from './styles';
import Theme from '@/styles/theme';

import { ThemeContext } from '@/hooks';

import { enUS, fr } from 'date-fns/locale';

const LOCAL_STORAGE_KEY = 'Theme';

interface ThemeProviderProps {
    children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
    const { i18n } = useTranslation();
    const { language } = i18n;
    const [locale, setLocale] = useState<Locale>(enUS);
    useEffect(() => {
        const language = i18n.language;
        const newLocale = ['fr', 'en'].includes(language) ? language : 'en';
        setLocale(newLocale === 'fr' ? fr : enUS);
    }, [i18n.language]);

    const [darkMode, setDarkMode] = useState<boolean | null>(null);

    const dir = language === 'ar' ? 'rtl' : 'ltr';

    useEffect(() => {
        document.dir = dir;
        const savedTheme = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (savedTheme !== null) {
            setDarkMode(savedTheme === 'dark');
        } else {
            const systemDarkMode = window.matchMedia(
                '(prefers-color-scheme: dark)',
            ).matches;
            setDarkMode(systemDarkMode);
            localStorage.setItem(
                LOCAL_STORAGE_KEY,
                systemDarkMode ? 'dark' : 'light',
            );
        }
    }, [language, dir]);

    const toggleDarkMode = () => {
        setDarkMode((prevDarkMode) => {
            const newDarkMode = !prevDarkMode;
            localStorage.setItem(
                LOCAL_STORAGE_KEY,
                newDarkMode ? 'dark' : 'light',
            );
            return newDarkMode;
        });
    };
    const setTheme = (theme?: 'dark' | 'light') => {
        theme && setDarkMode(theme === 'dark');
    };
    const theme = createTheme(
        Theme(dir, darkMode ? 'dark' : 'light') as ThemeOptions,
    );

    return (
        <LocalizationProvider
            dateAdapter={AdapterDateFns}
            adapterLocale={locale}
        >
            <ThemeContext.Provider
                value={{
                    darkMode: darkMode || false,
                    toggleDarkMode,
                    setTheme,
                    theme,
                    dir,
                }}
            >
                <MuiTheme theme={theme}>
                    <Main>{children}</Main>
                </MuiTheme>
            </ThemeContext.Provider>
        </LocalizationProvider>
    );
};
