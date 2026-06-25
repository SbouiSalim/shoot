import { useState } from 'react';

import { Box, Paper, Tab, Tabs, Typography } from '@mui/material';

import { useTranslation } from '@/hooks';

import { Details } from './tabs/details/details';
import { Password } from './tabs/update-password/password';

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box sx={{ p: 3 }}>
                    <Typography>{children}</Typography>
                </Box>
            )}
        </div>
    );
}

function a11yProps(index: number) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
    };
}
const Profile = () => {
    const [value, setValue] = useState(0);
    const { t } = useTranslation('Settings');

    const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };
    return (
        <Paper elevation={0}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs
                    value={value}
                    onChange={handleChange}
                    aria-label="basic tabs example"
                >
                    <Tab label={t('MyDetails')} {...a11yProps(0)} />
                    <Tab label={t('Password')} {...a11yProps(1)} />
                </Tabs>
            </Box>
            <CustomTabPanel value={value} index={0}>
                <Details />
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
                <Password />
            </CustomTabPanel>
        </Paper>
    );
};

export default Profile;
