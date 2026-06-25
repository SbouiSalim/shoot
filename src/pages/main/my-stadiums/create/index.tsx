import { useState } from 'react';

import { SubmitHandler, useForm } from 'react-hook-form';

import { useNavigate } from 'react-router-dom';

import { Box, Step, StepLabel, Stepper, Typography } from '@mui/material';

import { FormProps, TurfType } from './types';

import { Button, Column, Form, Row } from '@/components';
import { useRegisterStadiumMutation } from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useAuth, useTranslation } from '@/hooks';

import Complete from './steps/Complete';
import StadiumInfo from './steps/StadiumInfo';
import StadiumLocation from './steps/StadiumLocation';
import StadiumPrice from './steps/StadiumPrice';

import { toast } from 'sonner';

// Import translation hook

const steps = [
    {
        titleKey: 'StadiumInformationDetails',
        number: 0,
        descriptionKey: 'StadiumInformationDetails',
    },
    {
        titleKey: 'StadiumLocation',
        number: 1,
        descriptionKey: 'StadiumLocation',
    },
    {
        titleKey: 'TartanDimensionsPricingPlan',
        number: 2,
        descriptionKey: 'TartanDimensionsPricingPlan',
    },
];

const CreateStadium = () => {
    const { t } = useTranslation('CreateStadium');
    const { User, RefetchProfile } = useAuth();
    const navigate = useNavigate();

    const methods = useForm<FormProps>({
        defaultValues: {
            email: User?.email?.email_value || '',
            description: '',
            name: '',
            phone: '',
            closing_time: '',
            opening_time: '',
            academy_monthly_price: '',
            academy_insurance_price: '',
            academy_registration_fee: '',
            address: {
                latitude: 0,
                longitude: 0,
                custom_value: '',
            },
            cover: '',
            files: [],
            turf_details: {
                name: '',
                description: '',
                players_capacity: '',
                price: '',
                length: '',
                width: '',
                type: TurfType.SOCCER,
            },
            profile_image: '',
        },
    });

    const [createStadium, { loading }] = useRegisterStadiumMutation();
    const [activeStep, setActiveStep] = useState(0);

    const handleNext = () => {
        if (validateStep(activeStep)) {
            setActiveStep((prevActiveStep) => prevActiveStep + 1);
        } else {
            toast.warning(t('PleaseFillInfo')); // Use translation
        }
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleStepClick = (step: number) => {
        setActiveStep(step);
    };

    const validateStep = (step: number) => {
        const data = methods.getValues();
        switch (step) {
            case 0:
                return (
                    data.name ||
                    data.description ||
                    data.phone ||
                    data.cover ||
                    (data.files && data.files.length > 0) ||
                    data.turf_details.name ||
                    data.turf_details.description ||
                    data.turf_details.players_capacity ||
                    data.turf_details.price ||
                    data.turf_details.length ||
                    data.turf_details.width
                );
            case 1:
                return (
                    data.address.latitude !== 0 || data.address.longitude !== 0
                );
            case 2:
                return (
                    data.turf_details.name ||
                    data.turf_details.description ||
                    data.turf_details.players_capacity ||
                    data.turf_details.price ||
                    data.turf_details.length ||
                    data.turf_details.width
                );
            default:
                return false;
        }
    };

    const onSubmit: SubmitHandler<FormProps> = async (data) => {
        await createStadium({
            variables: {
                input: {
                    name: data?.name,
                    email: data?.email,
                    description: data?.description,
                    phone: data?.phone,
                    address: {
                        latitude: +data?.address?.latitude,
                        longitude: +data?.address?.longitude,
                        custom_value: data?.address?.custom_value,
                    },
                    academy_monthly_price:
                        +data?.academy_monthly_price || undefined,
                    academy_insurance_price:
                        +data?.academy_insurance_price || undefined,
                    academy_registration_fee:
                        +data?.academy_registration_fee || undefined,
                    turf_details: {
                        name: data?.turf_details?.name,
                        description: data?.turf_details?.description,
                        players_capacity: +data?.turf_details?.players_capacity,
                        price: +data?.turf_details?.price,
                        length: +data?.turf_details?.length,
                        width: +data?.turf_details?.width,
                        type: "SOCCER",
                    },
                    images: data?.files || [],
                    cover_selection: {
                        file_id_or_index: data.files
                            .findIndex((x) => x?.id === data?.cover)
                            .toString(),
                        source: 'ORDER_INDEX',
                    },
                    logo: data.profile_image,
                    session_duration_in_seconds: undefined,
                    closing_time: new Date(data?.closing_time),
                    opening_time: new Date(data?.opening_time),
                },
            },
            onCompleted: () => {
                toast(t('Success'));
                navigate('/my-stadiums');
                RefetchProfile();
            },
            onError: (error) => getErrorMessage(error),
        });
    };

    return (
        <Form
            methods={methods}
            sx={{ display: 'flex', gap: '15px', flexDirection: 'column' }}
        >
            <Row>
                <Stepper
                    activeStep={activeStep}
                    connector={<></>}
                    sx={{
                        display: 'flex',
                        width: '100%',
                        gap: 1,
                    }}
                >
                    {steps.map((item) => (
                        <Step
                            key={item.titleKey}
                            sx={{
                                flex: 1,
                            }}
                            onClick={() => handleStepClick(item.number)}
                        >
                            <Column sx={{ flex: 1, gap: 1 }}>
                                <StepLabel
                                    StepIconComponent={() => null}
                                    sx={{
                                        alignItems: 'start',
                                        flexDirection: 'row-reverse',
                                        cursor: 'pointer',
                                        '& :hover': {
                                            cursor: 'pointer',
                                        },
                                    }}
                                >
                                    <Typography
                                        variant="subtitle2"
                                        sx={{
                                            maxWidth: '100%',
                                            textOverflow: 'ellipsis',
                                            overflow: 'hidden',
                                            whiteSpace: 'nowrap',
                                        }}
                                    >
                                        {t(item.titleKey)}
                                    </Typography>
                                    <Typography
                                        sx={{
                                            maxWidth: '100%',
                                            textOverflow: 'ellipsis',
                                            overflow: 'hidden',
                                            whiteSpace: 'nowrap',
                                        }}
                                        variant="body1"
                                        color="GrayText"
                                    >
                                        {t(item.descriptionKey)}{' '}
                                    </Typography>
                                </StepLabel>
                                <Box
                                    minHeight="3px"
                                    borderRadius={2}
                                    flex={1}
                                    sx={(theme) => ({
                                        backgroundColor:
                                            activeStep > item.number - 1
                                                ? theme.palette.secondary.main
                                                : 'grey',
                                    })}
                                />
                            </Column>
                        </Step>
                    ))}
                </Stepper>
            </Row>
            <Box position="relative">
                <Button
                    disabled={activeStep === 0}
                    onClick={handleBack}
                    variant="pill"
                    sx={{
                        position: 'absolute',
                        insetInlineStart: 0,
                        top: 0,
                    }}
                >
                    {t('Back')}
                </Button>

                {activeStep === steps.length ? (
                    <></>
                ) : (
                    <Button
                        onClick={
                            activeStep === steps.length - 1
                                ? methods.handleSubmit(onSubmit)
                                : handleNext
                        }
                        variant="contained"
                        loading={loading}
                        sx={{
                            position: 'absolute',
                            insetInlineEnd: 0,
                            top: 0,
                        }}
                    >
                        {activeStep === steps.length - 1
                            ? t('Finish')
                            : t('Next')}{' '}
                    </Button>
                )}
            </Box>
            <Box padding={5} maxWidth={'100%'}>
                {activeStep === 0 && <StadiumInfo />}
                {activeStep === 1 && <StadiumLocation />}
                {activeStep === 2 && <StadiumPrice />}
                {activeStep === 3 && <Complete />}
            </Box>
        </Form>
    );
};

export default CreateStadium;
