import { useForm } from 'react-hook-form';

import { Box, Skeleton, SxProps, Theme } from '@mui/material';

import ChooseStadium from '@/Assets/Svg/chooseStadium';
import { Form, Select } from '@/components';
import { useGetMyStadiumsQuery } from '@/graphql/types';
import { useAuth, useTheme, useTranslation } from '@/hooks';

export const StadiumSelect = ({ sx }: { sx?: SxProps<Theme> }) => {
    const { User, swicthProfile } = useAuth();
    const { data, loading } = useGetMyStadiumsQuery();
    const { t, i18n } = useTranslation('Components');
    const { darkMode } = useTheme();

    const methods = useForm({
        defaultValues: { stadium: User?.currentStadium?.stadium_id },
    });

    if (loading) return <Skeleton width={80} />;
    if (data?.myStadiums?.data && User?.currentStadium?.stadium_id)
        return (
            <Form methods={methods} sx={sx}>
                <Select
                    label={t('ActiveStadium')}
                    size="small"
                    onSelectionchange={(x: string) =>
                        swicthProfile(x, () =>
                            methods.reset({
                                stadium: User?.currentStadium?.stadium_id,
                            }),
                        )
                    }
                    startAdornment={
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                marginInlineEnd: '8px',
                                marginInlineStart:
                                    i18n.language !== 'ar' ? '0px' : '30px',
                            }}
                        >
                            <ChooseStadium
                                width={22}
                                height={22}
                                fill={darkMode ? '#AFEA01' : '#71B600'}
                            />
                        </Box>
                    }
                    variant="outlined"
                    name="stadium"
                    data={data?.myStadiums?.data.filter(
                        (item) => item.status === 'ACTIVE',
                    )}
                    getOptionLabel={(item) => item?.name}
                    getOptionValue={(item) => item?.stadium_id}
                />
            </Form>
        );
};
