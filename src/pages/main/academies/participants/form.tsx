import { useEffect, useState } from 'react';

import {
    SubmitHandler,
    useForm,
    useFormContext,
    useWatch,
} from 'react-hook-form';

import { Typography } from '@mui/material';
import { Box } from '@mui/system';

import { FormGuardianProps, FormProps } from './types';

import {
    Button,
    Column,
    DatePicker,
    Dropzone,
    Form,
    Input,
    RadioGroup,
    Row,
    Select,
} from '@/components';
import { ModalAddGuardian } from '@/components/ui/modals/modalAddGuardian';
import {
    AcademyParticipantsQuery,
    useAcademyGroupsQuery,
    useAcademyGuardiansQuery,
    useCreateAcademyGuardianMutation,
    useCreateAcademyParticipantMutation,
    useUpdateAcademyParticipantMutation,
} from '@/graphql/types';
import { formatNames, getErrorMessage } from '@/helpers';
import { useTheme, useTranslation } from '@/hooks';

import SearchableDropdown from './SearchableDropdown';

import { toast } from 'sonner';

const FormParticipant = ({
    participant,
    handleClose,
    refetch,
    Visibility,
}: {
    participant:
        | AcademyParticipantsQuery['academyParticipants']['data'][0]
        | null;
    Visibility: 'create' | 'edit' | false;
    handleClose: () => void;
    refetch: () => void;
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [sortAsc, setSortAsc] = useState(true);
    const methods = useFormContext<FormProps>();
    const ParentForm = useForm<FormGuardianProps>({
        defaultValues: {
            search: '',
            CIN: '',
            FirstName: '',
            LastName: '',
            job: '',
            note: '',
            email: '',
            phone: '',
            secondPhone: '',
        },
    });
    const { darkMode } = useTheme();
    const dataWatch = useWatch({ control: methods.control });
    const { t } = useTranslation('Participants');
    const [createParticipant, { loading: loadingCreate }] =
        useCreateAcademyParticipantMutation();
    const [updateParticipant, { loading: loadingUpdate }] =
        useUpdateAcademyParticipantMutation();
    const [createAcademyGuardian, { loading: createLoading }] =
        useCreateAcademyGuardianMutation();
    const { data: dataGroups } = useAcademyGroupsQuery({});
    const { data: dataGuardians, refetch: refetchGuardians } =
        useAcademyGuardiansQuery({
            variables: {
                paginationInput: {
                    page: 1,
                    limit: 10,
                },
                academyGuardianFindOptionsInput: {
                    sortOption: {
                        field: 'first_name',
                        order: sortAsc ? 'asc' : 'desc',
                    },
                    searchOption: dataWatch?.academy_guardian_id_Search
                        ? {
                              fields: [
                                  'first_name',
                                  'last_name',
                                  'email',
                                  'identifier',
                                  'phone',
                                  'second_phone',
                              ],
                              value:
                                  dataWatch?.academy_guardian_id_Search || '',
                          }
                        : undefined,
                },
            },
        });

    const [guardianOptions, setGuardianOptions] = useState<
        { label: string; value: string }[]
    >([]);

    useEffect(() => {
        if (dataGuardians?.academyGuardians?.data) {
            const options = dataGuardians.academyGuardians.data.map((item) => {
                return {
                    label: formatNames(item?.first_name, item?.last_name),
                    value: item?.academy_guardian_id,
                };
            });
            setGuardianOptions(options);
        }
    }, [dataGuardians]);

    const onSubmit = (data: FormGuardianProps) => {
        createAcademyGuardian({
            variables: {
                createAcademyGuardianInput: {
                    identifier: data.CIN,
                    first_name: data.FirstName,
                    last_name: data.LastName,
                    ...(data.job && { job: data.job }),
                    ...(data.note && { note: data.note }),
                    ...(data.email && { email: data.email }),
                    ...(data.secondPhone && {
                        second_phone: data.secondPhone,
                    }),
                    phone: data.phone,
                },
            },
            onCompleted: (data) => {
                ParentForm.reset();
                toast.success(t('SuccessMessage'));
                setIsOpen(false);
                refetchGuardians();
                methods.setValue(
                    'academy_guardian_id',
                    data.createAcademyGuardian.academy_guardian_id,
                );
            },
            onError: (error) => {
                getErrorMessage(error);
            },
        });
    };
    const onShowModal = () => {
        ParentForm.reset({
            search: '',
            CIN: '',
            FirstName: '',
            LastName: '',
            job: '',
            note: '',
            email: '',
            phone: '',
            secondPhone: '',
        });
        setIsOpen(true);
    };
    const onCloseModal = () => {
        setIsOpen(false);
    };

    const handleSubmit: SubmitHandler<FormProps> = (data) => {
        if (participant?.academy_participant_id) {
            updateParticipant({
                variables: {
                    updateAcademyParticipantInput: {
                        name: data.name,
                        last_name: data.last_name,
                        academy_group_id: data.academy_group_id || undefined,
                        academy_guardian_id: data.academy_guardian_id,
                        special_price_type: data.special_price_type,
                        status: data?.status || 'ACTIVE',
                        image:
                            typeof data.image !== 'string'
                                ? data.image
                                : undefined,
                        special_price: parseFloat(
                            data?.special_price?.toString() ?? '0',
                        ),
                        birth_date: data?.birth_date || new Date(),
                        gender: data.gender || 'MALE',
                        academy_participant_id:
                            participant?.academy_participant_id,
                        note: data.note || '',
                    },
                },
                onCompleted: () => {
                    toast.success(t('SuccessMessage'));
                    methods.reset();
                    handleClose?.();
                    refetch();
                },
                onError: (error) => {
                    getErrorMessage(error);
                },
            });
        } else {
            createParticipant({
                variables: {
                    createAcademyParticipantInput: {
                        name: data.name,
                        last_name: data.last_name,
                        academy_group_id: data?.academy_group_id || undefined,
                        academy_guardian_id: data.academy_guardian_id,
                        status: data?.status || 'ACTIVE',
                        special_price_type: data.special_price_type,
                        image:
                            typeof data.image !== 'string'
                                ? data.image
                                : undefined,
                        special_price: data?.special_price
                            ? parseFloat(data?.special_price)
                            : null,
                        birth_date: data?.birth_date || new Date(),
                        gender: data.gender || 'MALE',
                        note: data.note || '',
                    },
                },
                onCompleted: () => {
                    toast.success(t('SuccessMessage'));
                    methods.reset();
                    handleClose?.();
                    refetch();
                },
                onError: (error) => {
                    getErrorMessage(error);
                },
            });
        }
    };
    return (
        <Form
            methods={methods}
            onSubmit={handleSubmit}
            Paper
            Column
            sx={{ gap: 2 }}
        >
            <Column alignItems="center" gap={1}>
                <Dropzone
                    name="image"
                    height="170px"
                    width="170px"
                    text={
                        <Box>
                            <Typography variant="body1">
                                <strong>{t('ClickToUpload')}</strong>{' '}
                                <Typography
                                    variant="body2"
                                    color="textSecondary"
                                >
                                    {t('OrDragAndDrop')}
                                </Typography>
                            </Typography>
                            <Typography variant="body2" color="textSecondary">
                                SVG, PNG, JPG (max. 800×400px)
                            </Typography>
                        </Box>
                    }
                />
            </Column>
            <Row gap={1}>
                <Input
                    type="text"
                    name="last_name"
                    label={t('EnterLastName')}
                    minLength={1}
                    size="small"
                />
                <Input
                    type="text"
                    name="name"
                    label={t('EnterFirstName')}
                    minLength={1}
                    required
                    size="small"
                />
            </Row>
            <Row>
                <Input
                    name="note"
                    type="text"
                    multiline
                    rows={5}
                    variant="outlined"
                    placeholder={t('Note')}
                    minLength={1}
                />
            </Row>
            <Row alignItems="center" gap={1}>
                <Select
                    label={t('SpecialPrice')}
                    name="special_price_type"
                    required
                    size="small"
                    sx={{
                        // height: '56px',
                        borderRadius: 2,
                    }}
                    data={[
                        {
                            id: 'DISABLED',
                            name: t('Disabled'),
                        },
                        {
                            id: 'FREE',
                            name: t('Free'),
                        },
                        {
                            id: 'PERCENTAGE',
                            name: t('Percent'),
                        },
                        {
                            id: 'VALUE',
                            name: t('Value'),
                        },
                    ]}
                    getOptionLabel={(item) => item.name}
                    getOptionValue={(item) => item.id}
                />
                <Input
                    type="string"
                    disabled={
                        dataWatch.special_price_type === 'DISABLED' ||
                        dataWatch.special_price_type === 'FREE'
                    }
                    label={t('SpecialPrice')}
                    name="special_price"
                    endAdornment={
                        dataWatch?.special_price_type === 'PERCENTAGE'
                            ? '%'
                            : 'TND'
                    }
                    size="small"
                />
            </Row>
            <Row alignItems="center" justifyContent="space-between" gap={1}>
                <Row flex={1}>
                    <Select
                        label={t('AcademyGroup')}
                        name="academy_group_id"
                        sx={{
                            // height: '56px',
                            borderRadius: 2,
                        }}
                        data={
                            dataGroups?.academyGroups?.data.map((item) => ({
                                id: item.academy_group_id,
                                name: item.name || '',
                            })) || []
                        }
                        getOptionLabel={(item) => item.name}
                        getOptionValue={(item) => item.id}
                        size="small"
                    />
                </Row>
            </Row>
            <Row gap={1}>
                <Box display="flex" flex={5}>
                    <SearchableDropdown
                        options={guardianOptions}
                        value={methods.watch('academy_guardian_id')}
                        onChange={(value) =>
                            methods.setValue('academy_guardian_id', value)
                        }
                        label={t('Guardian')}
                        error={
                            methods.formState.errors.academy_guardian_id
                                ?.message
                        }
                        t={t}
                        name="academy_guardian_id_Search"
                        setSortAsc={setSortAsc}
                        sortAsc={sortAsc}
                    />
                </Box>
                <Box display="flex" flex={3}>
                    <Button
                        borderRadius={2}
                        size="small"
                        sx={{
                            color: darkMode ? 'white' : 'black',
                            border: darkMode
                                ? '1px solid #ffffff30'
                                : '1px solid grey',
                        }}
                        onClick={onShowModal}
                        variant="outlined"
                    >
                        {t('AddParent')}
                    </Button>
                </Box>
            </Row>

            <RadioGroup
                label={t('Gender')}
                name="gender"
                row
                data={['MALE', 'FEMALE']}
                getOptionLabel={(x) => t(x)}
                getOptionValue={(x) => x}
                required
            />
            <DatePicker
                label={t('BirthDate')}
                name="birth_date"
                variant="outlined"
                required
                size="small"
            />
            {Visibility === 'edit' && (
                <Select
                    name="status"
                    label={t('ActivateParticipant')}
                    required
                    data={[
                        {
                            id: 'ACTIVE',
                            name: t('ACTIVE'),
                        },
                        {
                            id: 'INACTIVE',
                            name: t('INACTIVE'),
                        },
                        {
                            id: 'BLOCKED',
                            name: t('BLOCKED'),
                        },
                    ]}
                    getOptionLabel={(item) => item.name}
                    getOptionValue={(item) => item.id}
                />
            )}
            <Box display="flex" justifyContent="space-between" gap={1}>
                <Button
                    fullWidth
                    variant="contained"
                    onClick={methods.handleSubmit(handleSubmit)}
                    loading={loadingCreate || loadingUpdate}
                >
                    {t('Submit')}
                </Button>
                <Button fullWidth variant="outlined" onClick={handleClose}>
                    {t('Cancel')}
                </Button>
            </Box>
            <Form methods={ParentForm} onSubmit={onSubmit}>
                <ModalAddGuardian
                    onSubmit={onSubmit}
                    textButton={t('Submit')}
                    open={isOpen}
                    handleClose={onCloseModal}
                    loading={createLoading}
                />
            </Form>
        </Form>
    );
};

export default FormParticipant;
