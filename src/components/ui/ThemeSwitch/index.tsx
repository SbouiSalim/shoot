import { useForm } from 'react-hook-form';

import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { Fab, IconButton, SxProps, Theme } from '@mui/material';

import { Form, Select } from '@/components';
import { useTheme, useTranslation } from '@/hooks';

export const ThemeSwitch = ({
    variant = 'icon',
    sx,
}: {
    variant?: 'fab' | 'select' | 'icon';
    sx?: SxProps<Theme>;
}) => {
    const { darkMode, setTheme, toggleDarkMode, theme } = useTheme();
    const { t } = useTranslation('Components');
    const methods = useForm<{ theme: 'dark' | 'light' }>({
        defaultValues: { theme: darkMode ? 'dark' : 'light' },
    });

    if (variant === 'select')
        return (
            <Form methods={methods} sx={sx}>
                <Select
                    size="small"
                    label={t('Theme')}
                    onSelectionchange={() =>
                        setTheme(darkMode ? 'light' : 'dark')
                    }
                    variant="outlined"
                    name="theme"
                    data={['dark', 'light']}
                    getOptionLabel={(item) =>
                        t(item.charAt(0).toUpperCase() + item.slice(1))
                    }
                    getOptionValue={(item) => item}
                    sx={{ mb: '-6px' }}
                />
            </Form>
        );

    if (variant === 'fab')
        return (
            <Fab
                onClick={toggleDarkMode}
                sx={{
                    ...{
                        width: 40,
                        height: 40,
                        background: theme.palette.primary.main,
                    },
                    ...sx,
                }}
            >
                {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
            </Fab>
        );
    return (
        <IconButton
            onClick={toggleDarkMode}
            sx={{
                ...{
                    width: 40,
                    height: 40,
                    background: theme.palette.primary.main,
                },
                ...sx,
            }}
        >
            {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
    );
};
