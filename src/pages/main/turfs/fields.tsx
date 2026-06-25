import { useForm } from 'react-hook-form';

import { Box, Typography } from '@mui/material';

import { Button, Column, Form, Input, Row } from '@/components';
import { useTheme, useTranslation } from '@/hooks';

const Fields = () => {
    const { theme, toggleDarkMode } = useTheme();
    const { i18n, t } = useTranslation('Components');
    const methods = useForm();
    const ColorBox = ({ color }: { color: string }) => (
        <>
            <Row gap={2} alignItems="center">
                <Box
                    sx={{
                        minWidth: '50px',
                        minHeight: '50px',
                        backgroundColor: color,
                        borderRadius: '50%',
                    }}
                ></Box>
                <Typography>{color}</Typography>
            </Row>
        </>
    );

    return (
        <Form methods={methods}>
            <Column gap={2} width={'100%'} alignItems="start">
                <Row gap={5}>
                    <Button
                        variant="contained"
                        onClick={() =>
                            i18n.language !== 'ar'
                                ? i18n.changeLanguage('ar')
                                : i18n.changeLanguage('en')
                        }
                    >
                        {t('SwitchLanguage')}
                    </Button>
                    <Button
                        variant="contained"
                        color="secondary"
                        onClick={toggleDarkMode}
                    >
                        {t('SwitchTheme')}
                    </Button>
                </Row>
                <Row gap={20}>
                    <Column alignItems="start" gap={2}>
                        <Typography textAlign="center" width="100%">
                            Primary
                        </Typography>
                        <ColorBox color={theme.palette.primary.main} />
                        <ColorBox color={theme.palette.primary.dark} />
                        <ColorBox color={theme.palette.primary.light} />
                        <ColorBox color={theme.palette.primary.contrastText} />
                    </Column>
                    <Column alignItems="start" gap={2}>
                        <Typography textAlign="center" width="100%">
                            Secondary
                        </Typography>
                        <ColorBox color={theme.palette.secondary.main} />
                        <ColorBox color={theme.palette.secondary.dark} />
                        <ColorBox color={theme.palette.secondary.light} />
                        <ColorBox
                            color={theme.palette.secondary.contrastText}
                        />
                    </Column>
                    <Column alignItems="start" gap={2}>
                        <Typography textAlign="center" width="100%">
                            success
                        </Typography>
                        <ColorBox color={theme.palette.success.main} />
                        <ColorBox color={theme.palette.success.dark} />
                        <ColorBox color={theme.palette.success.light} />
                        <ColorBox color={theme.palette.success.contrastText} />
                    </Column>
                    <Column alignItems="start" gap={2}>
                        <Typography textAlign="center" width="100%">
                            error
                        </Typography>
                        <ColorBox color={theme.palette.error.main} />
                        <ColorBox color={theme.palette.error.dark} />
                        <ColorBox color={theme.palette.error.light} />
                        <ColorBox color={theme.palette.error.contrastText} />
                    </Column>
                </Row>
                <Row alignItems="start" gap={30}>
                    <Column alignItems="start" gap={2}>
                        <Typography
                            textAlign="center"
                            variant="h1"
                            width="100%"
                        >
                            Typography Test For H1 Variant
                        </Typography>
                        <Typography
                            textAlign="center"
                            variant="h2"
                            width="100%"
                        >
                            Typography Test For H2 Variant
                        </Typography>
                        <Typography
                            textAlign="center"
                            variant="h3"
                            width="100%"
                        >
                            Typography Test For H3 Variant
                        </Typography>
                        <Typography
                            textAlign="center"
                            variant="h4"
                            width="100%"
                        >
                            Typography Test For H4 Variant
                        </Typography>
                        <Typography
                            textAlign="center"
                            variant="h5"
                            width="100%"
                        >
                            Typography Test For H5 Variant
                        </Typography>
                        <Typography
                            textAlign="center"
                            variant="h6"
                            width="100%"
                        >
                            Typography Test For H6 Variant
                        </Typography>
                        <Typography
                            textAlign="center"
                            variant="subtitle1"
                            width="100%"
                        >
                            Typography Test For Subtitle 1 Variant
                        </Typography>
                        <Typography
                            textAlign="center"
                            variant="subtitle2"
                            width="100%"
                        >
                            Typography Test For Subtitle 2 Variant
                        </Typography>
                        <Typography
                            textAlign="center"
                            variant="body1"
                            width="100%"
                        >
                            Typography Test For body1 Variant
                        </Typography>
                        <Typography
                            textAlign="center"
                            variant="body2"
                            width="100%"
                        >
                            Typography Test For body2 Variant
                        </Typography>
                        <Typography
                            textAlign="center"
                            variant="caption"
                            width="100%"
                        >
                            Typography Test For caption Variant
                        </Typography>
                    </Column>
                    <Column>
                        <Input
                            name="test"
                            label="test"
                            variant="outlined"
                            width="500px"
                        />
                        <Input
                            name="test2"
                            label="test"
                            variant="filled"
                            width="500px"
                        />
                        <Row gap={20}>
                            <Button color="secondary" variant="contained">
                                Save
                            </Button>
                            <Button variant="outlined" color="error">
                                Reset
                            </Button>
                        </Row>
                    </Column>
                </Row>
            </Column>
        </Form>
    );
};
export default Fields;
