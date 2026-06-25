import { useEffect } from 'react';

import { useForm, useWatch } from 'react-hook-form';

import { SxProps, Theme } from '@mui/material';

import { Form, Select } from '@/components';
import { useTranslation } from '@/hooks';
import { Languages } from '@/utils/config';

export const LangSelect = ({ sx }: { sx?: SxProps<Theme> }) => {
    const { i18n, t } = useTranslation('Languages');

    const methods = useForm({ defaultValues: { language: i18n.language } });
    const dataWatch = useWatch({ control: methods.control });
    useEffect(() => {
        i18n.changeLanguage(dataWatch.language);
    }, [dataWatch.language, i18n]);

    return (
        <Form methods={methods} sx={sx}>
            <Select
                label={t('Language')}
                size="small"
                variant="outlined"
                name="language"
                data={Languages}
                getOptionLabel={(item) => t(item.Language)}
                getOptionValue={(item) => item.Key}
                sx={{ mb: '-6px', ...sx }}
            />
        </Form>
    );
};
