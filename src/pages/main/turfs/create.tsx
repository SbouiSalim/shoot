import { SubmitHandler, useForm } from 'react-hook-form';

import { useNavigate, useParams } from 'react-router-dom';

import { Box } from '@mui/material';

import { Button, Column, Form, Image, Input, Row, Select } from '@/components';
import { Images } from '@/constants';
import { useCreateTurfMutation } from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useTranslation } from '@/hooks';

import { FormProps } from './create.types';

import { TurfType, TurfTypeOption } from '../my-stadiums/create/types';

import { toast } from 'sonner';

export const CreateTurf = () => {
    const { t } = useTranslation('Turf');
    const navigate = useNavigate();
    const { id } = useParams();
    const methods = useForm<FormProps>({
        defaultValues: {
            name: '',
            description: '',
            players_capacity: '',
            price: '',
            length: '',
            width: '',
            type: TurfType.SOCCER,
        },
    });
    // Define turf type options using the enum
    const turfTypeOptions: TurfTypeOption[] = [
        { value: TurfType.SOCCER, label: t(TurfType.SOCCER) },
        { value: TurfType.TENNIS, label: t(TurfType.TENNIS) },
        { value: TurfType.BASKET, label: t(TurfType.BASKET) },
        { value: TurfType.VOLLEY, label: t(TurfType.VOLLEY) },
        { value: TurfType.PADEL, label: t(TurfType.PADEL) },
    ];
    const [createTurf, { loading }] = useCreateTurfMutation();
    const onSubmit: SubmitHandler<FormProps> = async (data) => {
        if (!id) {
            throw new Error('Stadium ID is undefined');
        }
        await createTurf({
            variables: {
                input: {
                    name: data?.name,
                    description: data?.description,
                    players_capacity: +data?.players_capacity,
                    price: +data?.price,
                    length: +data?.length,
                    width: +data?.width,
                    stadium_id: id,
                    type: data?.type,
                },
            },
            onCompleted: () => {
                toast.success(t('TurfCreatedSuccessfully'));
                navigate(`/my-stadiums/${id}`);
            },
            onError: (error) => getErrorMessage(error),
        });
    };
    return (
        <Form methods={methods} onSubmit={onSubmit}>
            <Column gap={3}>
                <Row gap={2} display="flex" justifyContent="end">
                    <Button variant="outlined">{t('Cancel')}</Button>
                    <Button type="submit" loading={loading} variant="contained">
                        {t('Create')}
                    </Button>
                </Row>
                <Row alignItems={'center'} gap={1} wrap>
                    <Column flex={1} gap={3} minWidth="300px">
                        <Row gap={2}>
                            <Input
                                variant="filled"
                                name="name"
                                label={t('TurfName')}
                            />
                        </Row>
                        <Row gap={2}>
                            <Input
                                variant="filled"
                                name="description"
                                label={t('TurfDescription')}
                                required
                                multiline
                                minRows={3}
                                maxRows={5}
                            />
                        </Row>
                        <Row gap={2}>
                            <Input
                                variant="filled"
                                name="length"
                                label={t('HeightInCentimeters')}
                                required
                                type="number"
                                min={1}
                            />
                            <Input
                                variant="filled"
                                name="width"
                                label={t('WidthInCentimeters')}
                                required
                                type="number"
                                min={1}
                            />
                        </Row>
                        <Row gap={2}>
                            <Input
                                variant="filled"
                                name="price"
                                label={t('Price')}
                                required
                                type="number"
                                min={1}
                            />
                            <Input
                                variant="filled"
                                name="players_capacity"
                                label={t('PlayersCapacity')}
                                required
                                type="number"
                                min={1}
                            />
                        </Row>
                        <Row gap={2}>
                            <Select
                                variant="filled"
                                name="type"
                                label={t('TurfType')}
                                data={turfTypeOptions}
                                getOptionValue={(option) => option.value}
                                getOptionLabel={(option) => option.label}
                                required
                            />
                        </Row>
                    </Column>
                    <Row flex={1} justifyContent="center">
                        <Box
                            sx={{
                                position: 'relative',
                                paddingTop: '60px',
                                height: 600,
                            }}
                        >
                            <Image
                                src={Images.Field}
                                height="600px"
                                alt="image"
                            />
                            <Box
                                position="absolute"
                                top={0}
                                sx={{
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                }}
                            >
                                <Input
                                    noHelperTextSpace
                                    size="small"
                                    width={100}
                                    name="length"
                                    required
                                    type="number"
                                    endAdornment="m"
                                    max={999999}
                                    min={1}
                                />
                            </Box>
                            <Box
                                position="absolute"
                                sx={{
                                    insetInlineEnd: -120,
                                    top: '50%',
                                }}
                            >
                                <Input
                                    noHelperTextSpace
                                    width={100}
                                    size="small"
                                    name="width"
                                    required
                                    type="number"
                                    endAdornment="m"
                                    max={999999}
                                    min={1}
                                />
                            </Box>
                        </Box>
                    </Row>
                </Row>
            </Column>
        </Form>
    );
};
