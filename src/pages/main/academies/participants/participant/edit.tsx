import { useEffect, useState } from 'react';

import { SubmitHandler, useForm, useWatch } from 'react-hook-form';

import { useParams } from 'react-router-dom';

import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import SearchIcon from '@mui/icons-material/Search';
import { IconButton, Menu, Typography } from '@mui/material';
import { Box } from '@mui/system';
import { ArrowDropDownIcon } from '@mui/x-date-pickers/icons';

import {
    BackButton,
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
    useAcademyGroupsQuery,
    useAcademyGuardiansQuery,
    useCreateAcademyGuardianMutation,
    useDetailsAcademyParticipantQuery,
    useUpdateAcademyParticipantMutation,
} from '@/graphql/types';
import { formatNames, getErrorMessage } from '@/helpers';
import { useTheme, useTranslation } from '@/hooks';

import { FormGuardianProps, FormProps } from '../types';

import { toast } from 'sonner';

const EditParticipant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [sortAsc, setSortAsc] = useState(true);
    const { id } = useParams();
    const methods = useForm<FormProps>({
        defaultValues: {
            name: '',
            last_name: '',
            academy_group_id: '',
            academy_guardian_id_Search: '',
            special_price_type: 'DISABLED',
            image: '',
            status: 'ACTIVE',
            academy_guardian_id: '',
            special_price: '',
            birth_date: '',
            gender: 'MALE',
            note: '',
        },
    });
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
    const [updateParticipant, { loading }] =
        useUpdateAcademyParticipantMutation();
    const [createAcademyGuardian, { loading: createLoading }] =
        useCreateAcademyGuardianMutation();
    const { data: dataGroups } = useAcademyGroupsQuery({});
    const {} = useDetailsAcademyParticipantQuery({
        variables: {
            uniqueInput: {
                id: id || '',
            },
        },
        onCompleted: (data) => {
            methods.reset({
                academy_group_id:
                    data?.academyParticipant?.academy_group_id || '',
                name: data?.academyParticipant?.name || '',
                last_name: data?.academyParticipant?.last_name || '',
                special_price:
                    data?.academyParticipant?.special_price?.toString() || '',
                birth_date: data?.academyParticipant?.birth_date
                    ? new Date(data?.academyParticipant?.birth_date)
                    : '',
                gender: data?.academyParticipant?.gender,
                note: data?.academyParticipant?.note || '',
                status: data?.academyParticipant?.status,
                image: data?.academyParticipant?.image?.url || '',
                special_price_type:
                    data?.academyParticipant?.special_price_type,
                academy_guardian_id:
                    data?.academyParticipant?.academy_guardian_id ?? undefined,
                academy_guardian_id_Search: '',
            });
        },
    });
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
                methods.reset();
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
                        typeof data.image !== 'string' ? data.image : undefined,
                    special_price: parseFloat(
                        data?.special_price?.toString() ?? '0',
                    ),
                    birth_date: data?.birth_date || new Date(),
                    gender: data.gender || 'MALE',
                    academy_participant_id: id ?? '',
                    note: data.note || '',
                },
            },
            onCompleted: () => {
                toast.success(t('SuccessMessage'));
                window.history.back();
            },
            onError: (error) => {
                getErrorMessage(error);
            },
        });
    };
    return (
        <Form
            methods={methods}
            onSubmit={handleSubmit}
            Paper
            Column
            sx={{ gap: 2 }}
        >
            <Row alignItems="center" justifyContent="space-between">
                <BackButton />
            </Row>
            <Typography variant="h5" fontWeight="bold">
                {t('EditParticipant')}
            </Typography>
            <Column alignItems="center" gap={2}>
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
                    name="name"
                    label={t('EnterFirstName')}
                    minLength={1}
                    required
                />
                <Input
                    type="text"
                    name="last_name"
                    label={t('EnterLastName')}
                    minLength={1}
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
            <Row gap={1}>
                <Select
                    label={t('SpecialPrice')}
                    name="special_price_type"
                    required
                    sx={{
                        height: '56px',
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
                />
            </Row>
            <Row alignItems="center" justifyContent="space-between" gap={1}>
                <Row flex={1}>
                    <Select
                        label={t('AcademyGroup')}
                        name="academy_group_id"
                        sx={{
                            height: '56px',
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
                    />
                </Row>
                <Row flex={1} gap={1}>
                    <Box sx={{ flex: 1 }}>
                        <Input
                            name="academy_guardian_id"
                            type="hidden"
                            required
                            rules={{
                                required: t('PleaseSelectParent'),
                            }}
                            sx={{ display: 'none' }}
                        />
                        <Button
                            variant="outlined"
                            onClick={(e) => setAnchorEl(e.currentTarget)}
                            sx={{
                                color: darkMode ? 'white' : 'black',
                                border: darkMode
                                    ? '1px solid #ffffff30'
                                    : '1px solid grey',
                                width: '100%',
                                borderRadius: 2,
                                height: '56px',
                                justifyContent: 'space-between',
                                borderColor: methods.formState.errors
                                    .academy_guardian_id
                                    ? 'error.main'
                                    : darkMode
                                      ? '#ffffff30'
                                      : 'grey.300',
                            }}
                            endIcon={<ArrowDropDownIcon />}
                        >
                            {guardianOptions.find(
                                (option) =>
                                    option.value ===
                                    methods.watch('academy_guardian_id'),
                            )?.label || t('Guardian')}
                        </Button>
                        {methods.formState.errors.academy_guardian_id && (
                            <Typography
                                color="error"
                                variant="caption"
                                sx={{ mt: 0.5 }}
                            >
                                {
                                    methods.formState.errors.academy_guardian_id
                                        .message
                                }
                            </Typography>
                        )}
                        <Menu
                            anchorEl={anchorEl}
                            open={Boolean(anchorEl)}
                            onClose={() => setAnchorEl(null)}
                            keepMounted
                        >
                            <Box sx={{ px: 1 }}>
                                <Row gap={1} alignItems="center">
                                    <Input
                                        name="academy_guardian_id_Search"
                                        placeholder={t('Search')}
                                        size="small"
                                        startAdornment={<SearchIcon />}
                                        onFocus={(e) => e.stopPropagation()}
                                        onClick={(e) => e.stopPropagation()}
                                        sx={{
                                            height: '40px',
                                            borderRadius: 2,
                                            backgroundColor: darkMode
                                                ? '#333'
                                                : '#f9f9f9',
                                            color: darkMode ? 'white' : 'black',
                                        }}
                                    />
                                    <IconButton
                                        onClick={() =>
                                            setSortAsc((prev) => !prev)
                                        }
                                        sx={{
                                            color: darkMode ? 'white' : 'black',
                                            border: darkMode
                                                ? '1px solid #ffffff30'
                                                : '1px solid grey',
                                            borderRadius: 2,
                                            height: '40px',
                                            width: '40px',
                                        }}
                                        size="small"
                                    >
                                        {sortAsc ? (
                                            <ArrowUpwardIcon />
                                        ) : (
                                            <ArrowDownwardIcon />
                                        )}
                                    </IconButton>
                                </Row>
                            </Box>
                            {guardianOptions.map((option, index) => (
                                <Box
                                    key={index}
                                    sx={{
                                        p: 1,
                                        cursor: 'pointer',
                                        borderRadius: 1,
                                        backgroundColor: darkMode
                                            ? '#444'
                                            : '#fff',
                                        color: darkMode ? 'white' : 'black',
                                        '&:hover': {
                                            backgroundColor: darkMode
                                                ? 'grey.700'
                                                : 'grey.200',
                                        },
                                    }}
                                    onClick={() => {
                                        methods.setValue(
                                            'academy_guardian_id',
                                            option.value,
                                        );
                                        setAnchorEl(null);
                                    }}
                                >
                                    {option.label}
                                </Box>
                            ))}
                        </Menu>
                    </Box>
                    <Button
                        borderRadius={2}
                        size="small"
                        sx={{
                            height: '56px',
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
                </Row>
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
            />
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
            <Box display="flex" justifyContent="flex-end" paddingTop={2}>
                <Button
                    variant="contained"
                    type="submit"
                    loading={loading}
                    sx={{
                        textTransform: 'capitalize',
                        padding: '8px 16px',
                        fontSize: '14px',
                        borderRadius: '8px',
                    }}
                >
                    {t('Submit')}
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

export default EditParticipant;
