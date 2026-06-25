import { useMemo, useState } from 'react';

import { useForm } from 'react-hook-form';

import ClearIcon from '@mui/icons-material/Clear';
import { Paper, Typography } from '@mui/material';

import { OutfitFormProps, OutfitItemProps } from './types';

import {
    Button,
    Column,
    Container,
    Form,
    ModalConfirmation,
    Row,
    Search,
    Table,
} from '@/components';
import { ColumnConfig } from '@/components/Commons/Table/types';
import { Svgs } from '@/constants';
import {
    useAcademyOutfitsQuery,
    useDeleteAcademyOutfitMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useQueryParams, useTheme, useTranslation } from '@/hooks';

import { FormOutfit } from './form';
import { SellOutfitModal } from './sell-modal';

import moment from 'moment';
import { toast } from 'sonner';

const defaultValues: OutfitFormProps = {
    name: '',
    description: '',
    price: '',
    sizes: [{ size: '', quantity: 0 }],
    image: '',
};

export const Outfits = () => {
    const { t } = useTranslation('Outfits');
    const { darkMode } = useTheme();
    const methods = useForm({ defaultValues });

    const {
        page = 1,
        limit = 10,
        query,
        sortField,
        sortOrder = 'desc',
    } = useQueryParams();

    const [visibility, setVisibility] = useState<'create' | 'edit' | false>(
        false,
    );
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [isSellModalOpen, setSellModalOpen] = useState(false);
    const [selectedOutfit, setSelectedOutfit] = useState<OutfitItemProps>(null);

    const { data, loading, refetch } = useAcademyOutfitsQuery({
        variables: {
            paginationInput: {
                limit: Number(limit),
                page: Number(page),
            },
            academyOutfitFindOptionsInput: {
                searchOption: query && {
                    fields: ['title', 'description'],
                    value: query,
                },
                sortOption: sortField && {
                    field: sortField,
                    order: sortOrder,
                },
            },
        },
        onError: (error) => getErrorMessage(error),
    });

    const [deleteAcademyOutfit] = useDeleteAcademyOutfitMutation({
        onError: (error) => getErrorMessage(error),
    });

    // Transform API data to match component expectations
    const transformedData = useMemo(() => {
        if (!data?.academyOutfits?.data) return [];

        return data.academyOutfits.data.map((outfit) => ({
            academy_outfit_id: outfit.academy_outfit_id,
            name: outfit.title || '',
            description: outfit.description || '',
            price: outfit.price,
            image: outfit.image
                ? {
                      url: outfit.image.url,
                  }
                : undefined,
            sizes: {
                data: outfit.variants.data.map((variant) => ({
                    size: variant.size,
                    quantity: variant.stock,
                    available_quantity: variant.available_stock,
                    academy_outfit_variant_id:
                        variant.academy_outfit_variant_id,
                })),
            },
            created_at:
                outfit.created_at instanceof Date
                    ? outfit.created_at.toISOString()
                    : String(outfit.created_at),
            updated_at:
                outfit.updated_at instanceof Date
                    ? outfit.updated_at.toISOString()
                    : String(outfit.updated_at),
        })) as NonNullable<OutfitItemProps>[];
    }, [data]);

    const onAdd = () => {
        setSelectedOutfit(null);
        setVisibility((prev) => (prev === 'create' ? false : 'create'));
        methods.reset({ ...defaultValues });
    };

    const onEdit = (outfit: OutfitItemProps) => {
        if (
            visibility === 'edit' &&
            selectedOutfit?.academy_outfit_id === outfit?.academy_outfit_id
        ) {
            setSelectedOutfit(null);
            setVisibility(false);
            methods.reset();
        } else {
            methods.reset({
                name: outfit?.name || '',
                description: outfit?.description || '',
                price: outfit?.price?.toString() || '',
                sizes: outfit?.sizes?.data?.map((s) => ({
                    size: s.size,
                    quantity: s.quantity,
                })) || [{ size: '', quantity: 0 }],
                image: outfit?.image?.url || '',
            });
            setVisibility('edit');
            setSelectedOutfit(outfit);
        }
    };

    const onClose = () => {
        setVisibility(false);
        setSelectedOutfit(null);
        methods.reset(defaultValues);
    };

    const confirmDeleteOutfit = (outfit: OutfitItemProps) => {
        setSelectedOutfit(outfit);
        setDeleteModalOpen(true);
    };

    const handleDeleteOutfit = () => {
        if (selectedOutfit?.academy_outfit_id) {
            deleteAcademyOutfit({
                variables: {
                    uniqueInput: {
                        id: selectedOutfit.academy_outfit_id,
                    },
                },
                onCompleted: () => {
                    setDeleteModalOpen(false);
                    toast.success(t('OutfitDeletedSuccessfully'));
                    refetch();
                    setSelectedOutfit(null);
                },
            });
        }
    };

    const handleSellOutfit = (outfit: OutfitItemProps) => {
        setSelectedOutfit(outfit);
        setSellModalOpen(true);
    };

    const columns: ColumnConfig<Record<string, unknown>>[] = [
        {
            type: 'image',
            header: t('Image'),
            field: 'image',
            valueKey: 'url',
            width: 60,
            height: 60,
        },
        {
            type: 'text',
            header: t('Name'),
            field: 'name',
            sortable: true,
            format: (value) => value || '-',
        },
        {
            type: 'text',
            header: t('Description'),
            field: 'description',
            format: (value) => value || '-',
        },
        {
            type: 'text',
            header: t('Price'),
            field: 'price',
            sortable: true,
            format: (value) => `${value} TND` || '-',
        },
        {
            type: 'text',
            header: t('AvailableSizes'),
            field: 'sizes',
            format: (value) => {
                if (!value?.data || value.data.length === 0) return '-';
                return value.data
                    .map(
                        (size: { size: string; available_quantity: number }) =>
                            `${size.size} (${size.available_quantity})`,
                    )
                    .join(', ');
            },
        },
        {
            type: 'text',
            header: t('CreatedAt'),
            field: 'created_at',
            sortable: true,
            format: (value) => moment(value).format('DD/MM/YYYY'),
        },
        {
            type: 'actions',
            header: t('Actions'),
            field: 'academy_outfit_id',
            headerAlign: 'end',
            cellAlign: 'end',
            getActions: (row) => {
                if (!row) return [];
                const outfitRow = row as NonNullable<OutfitItemProps>;
                return [
                    {
                        icon: <Svgs.Invoice />,
                        onClick: () => handleSellOutfit(outfitRow),
                        tooltip: t('SellToParticipant'),
                    },
                    {
                        icon:
                            outfitRow.academy_outfit_id ===
                                selectedOutfit?.academy_outfit_id &&
                            visibility === 'edit' ? (
                                <ClearIcon />
                            ) : (
                                <Svgs.Edit
                                    fill={darkMode ? '#F2F2F2' : 'black'}
                                />
                            ),
                        onClick: () => {
                            onEdit(outfitRow);
                        },
                        tooltip: t('Edit'),
                    },
                    {
                        icon: <Svgs.Trash />,
                        onClick: () => confirmDeleteOutfit(outfitRow),
                        tooltip: t('Delete'),
                    },
                ];
            },
        },
    ];

    return (
        <Form methods={methods} Column gap={3}>
            <Row justifyContent="space-between" alignItems="start">
                <Column>
                    <Typography variant="h6">{t('Outfits')}</Typography>
                    <Typography>{t('ManageAcademyOutfits')}</Typography>
                </Column>
                <Button variant="contained" onClick={onAdd}>
                    {visibility === 'create' ? t('Close') : t('AddOutfit')}
                </Button>
            </Row>
            <Column gap={3}>
                <Column gap={1} flex={3}>
                    <Paper>
                        <Row gap={2}>
                            <Search />
                        </Row>
                    </Paper>
                </Column>
                <Container
                    visibilityLeft={!!visibility}
                    flexLeft={5}
                    flexRight={4}
                >
                    <Table
                        data={transformedData}
                        count={data?.academyOutfits?.pageInfo?.totalCount || 0}
                        loading={loading}
                        columns={columns}
                    />
                    <FormOutfit
                        Visibility={visibility}
                        handleClose={onClose}
                        outfit={selectedOutfit}
                        refetch={refetch}
                    />
                </Container>
            </Column>
            <ModalConfirmation
                title={t('DeleteOutfit')}
                message={t('AreYouSureToDeleteOutfit')}
                textButtonLeft={t('Cancel')}
                textButtonRight={t('Delete')}
                onClickLeft={() => setDeleteModalOpen(false)}
                onClickRight={handleDeleteOutfit}
                handleClose={() => setDeleteModalOpen(false)}
                open={isDeleteModalOpen}
                isDelete
            />
            <SellOutfitModal
                open={isSellModalOpen}
                outfit={selectedOutfit}
                handleClose={() => {
                    setSellModalOpen(false);
                    setSelectedOutfit(null);
                }}
                refetch={refetch}
            />
        </Form>
    );
};
