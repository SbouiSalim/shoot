import { SubmitHandler, useFieldArray, useFormContext } from 'react-hook-form';

import AddIcon from '@mui/icons-material/Add';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import DeleteIcon from '@mui/icons-material/Delete';
import { IconButton, Paper, Typography } from '@mui/material';

import { OutfitFormProps, OutfitItemProps } from './types';

import { Button, Column, Dropzone, Input, Row } from '@/components';
import {
    useCreateAcademyOutfitMutation,
    useCreateAcademyOutfitVariantMutation,
    useDeleteAcademyOutfitVariantMutation,
    useUpdateAcademyOutfitMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { useTranslation } from '@/hooks';

import { toast } from 'sonner';

export const FormOutfit = ({
    outfit,
    handleClose,
    refetch,
    Visibility,
}: {
    outfit: OutfitItemProps;
    Visibility: 'create' | 'edit' | false;
    handleClose: () => void;
    refetch: () => void;
}) => {
    const { t } = useTranslation('Outfits');
    const methods = useFormContext<OutfitFormProps>();
    const { control, handleSubmit } = methods;

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'sizes',
    });

    const [createAcademyOutfit, { loading: loadingCreate }] =
        useCreateAcademyOutfitMutation({
            onError: (error) => getErrorMessage(error),
        });

    const [updateAcademyOutfit, { loading: loadingUpdate }] =
        useUpdateAcademyOutfitMutation({
            onError: (error) => getErrorMessage(error),
        });

    const [createAcademyOutfitVariant] = useCreateAcademyOutfitVariantMutation({
        onError: (error) => getErrorMessage(error),
    });

    const [deleteAcademyOutfitVariant] = useDeleteAcademyOutfitVariantMutation({
        onError: (error) => getErrorMessage(error),
    });

    const onSubmit: SubmitHandler<OutfitFormProps> = async (data) => {
        try {
            if (outfit?.academy_outfit_id) {
                // Update existing outfit
                await updateAcademyOutfit({
                    variables: {
                        updateAcademyOutfitInput: {
                            academy_outfit_id: outfit.academy_outfit_id,
                            title: data.name,
                            description: data.description || null,
                            price: +data.price,
                            image:
                                typeof data.image !== 'string'
                                    ? data.image
                                    : undefined,
                        },
                    },
                });

                // Delete existing variants and create new ones
                const existingVariants = outfit.sizes?.data || [];
                for (const variant of existingVariants) {
                    if (variant.academy_outfit_variant_id) {
                        await deleteAcademyOutfitVariant({
                            variables: {
                                uniqueInput: {
                                    id: variant.academy_outfit_variant_id,
                                },
                            },
                        });
                    }
                }

                // Create new variants
                for (const size of data.sizes) {
                    await createAcademyOutfitVariant({
                        variables: {
                            createAcademyOutfitVariantInput: {
                                academy_outfit_id: outfit.academy_outfit_id,
                                size: size.size,
                                stock: +size.quantity,
                                price: +data.price,
                            },
                        },
                    });
                }

                toast.success(t('OutfitUpdatedSuccessfully'));
            } else {
                // Create new outfit
                const result = await createAcademyOutfit({
                    variables: {
                        createAcademyOutfitInput: {
                            title: data.name,
                            description: data.description || null,
                            price: +data.price,
                            image:
                                typeof data.image !== 'string'
                                    ? data.image
                                    : undefined,
                        },
                    },
                });

                const newOutfitId =
                    result.data?.createAcademyOutfit?.academy_outfit_id;

                if (newOutfitId) {
                    // Create variants for each size
                    for (const size of data.sizes) {
                        await createAcademyOutfitVariant({
                            variables: {
                                createAcademyOutfitVariantInput: {
                                    academy_outfit_id: newOutfitId,
                                    size: size.size,
                                    stock: +size.quantity,
                                    price: +data.price,
                                },
                            },
                        });
                    }
                }

                toast.success(t('OutfitCreatedSuccessfully'));
            }

            methods.reset();
            handleClose?.();
            refetch();
        } catch (error) {
            // Error handling is done in mutation hooks
        }
    };

    if (!Visibility) return null;

    return (
        <Paper sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 3 }}>
            <Row alignContent="center" justifyContent="space-between">
                <Typography variant="h5" component="h1">
                    {outfit ? t('EditOutfit') : t('AddOutfit')}
                </Typography>
                <IconButton onClick={handleClose}>
                    <CloseRoundedIcon />
                </IconButton>
            </Row>

            <Dropzone name="image" />

            <Input name="name" required minLength={2} label={t('Name')} />

            <Input
                name="description"
                label={t('Description')}
                multiline
                rows={3}
            />

            <Input
                name="price"
                label={t('Price')}
                type="number"
                required
                inputProps={{ min: 0, step: 0.01 }}
            />

            <Column gap={2}>
                <Row justifyContent="space-between" alignItems="center">
                    <Typography variant="subtitle1">{t('Sizes')}</Typography>
                    <IconButton
                        onClick={() => append({ size: '', quantity: 0 })}
                        color="primary"
                        size="small"
                    >
                        <AddIcon />
                    </IconButton>
                </Row>

                {fields.map((field, index) => (
                    <Row key={field.id} gap={2} alignItems="center">
                        <Input
                            name={`sizes.${index}.size`}
                            label={t('Size')}
                            required
                            placeholder="S, M, L, XL..."
                        />
                        <Input
                            name={`sizes.${index}.quantity`}
                            label={t('Quantity')}
                            type="number"
                            required
                            inputProps={{ min: 0 }}
                        />
                        {fields.length > 1 && (
                            <IconButton
                                onClick={() => remove(index)}
                                color="error"
                                size="small"
                            >
                                <DeleteIcon />
                            </IconButton>
                        )}
                    </Row>
                ))}
            </Column>

            <Row gap={2} width="100%">
                <Button
                    type="button"
                    loading={loadingUpdate || loadingCreate}
                    fullWidth
                    onClick={handleSubmit(onSubmit)}
                >
                    {t('Save')}
                </Button>
                <Button
                    type="reset"
                    fullWidth
                    onClick={handleClose}
                    variant="outlined"
                >
                    {t('Cancel')}
                </Button>
            </Row>
        </Paper>
    );
};
