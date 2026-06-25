import { useMemo } from 'react';

import { useFormContext, useWatch } from 'react-hook-form';

import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { Box, Divider, IconButton, Paper, Typography } from '@mui/material';

import { PermissionProps } from './types';

import { Button, Column, Input, Row } from '@/components';
import { CheckboxElement } from '@/components/Commons/CheckBoxElemet/checkBoxElement';
import { StadiumRolesQuery } from '@/graphql/types';
import { useTranslation } from '@/hooks';

export const SideForm = ({
    selected,
    handleClose,
    visibility,
    loading,
}: {
    visibility: false | 'create' | 'edit' | 'view';
    selected?: StadiumRolesQuery['stadiumRoles']['data'][0] | null;
    handleClose: () => void;
    loading: boolean;
}) => {
    const { control, reset } = useFormContext();
    const permissions: PermissionProps = useWatch({
        control,
        name: 'permissions_ids',
    });
    const AllSelected = useMemo(
        () => !permissions.find((y) => !y.isChecked),
        [permissions],
    );

    const { t } = useTranslation('Roles');
    const Permissions: PermissionProps = useWatch({
        name: 'permissions_ids',
        control,
    });

    if (visibility === 'view') {
        return (
            <Paper sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Row
                    alignContent="center"
                    justifyContent="space-between"
                    px={2}
                >
                    <Typography variant="h5" component="h1">
                        {selected?.name}
                    </Typography>
                    <IconButton onClick={handleClose}>
                        <CloseRoundedIcon />
                    </IconButton>
                </Row>
                <Divider />
                <Column
                    maxHeight={'calc(100vh - 450px)'}
                    overflow={'auto'}
                    px={2}
                    gap={2}
                >
                    {Permissions?.filter((x) => x.isChecked).map((perm) => (
                        <Column key={perm.stadium_permission_id}>
                            <Typography>{perm.name}</Typography>
                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                {perm.description}
                            </Typography>
                        </Column>
                    ))}
                </Column>
            </Paper>
        );
    }
    return (
        <Paper sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Row alignContent="center" justifyContent="space-between">
                <Typography variant="h5" component="h1">
                    {selected ? t('EditRole') : t('AddRole')}
                </Typography>

                <IconButton onClick={handleClose}>
                    <CloseRoundedIcon />
                </IconButton>
            </Row>
            <Input name="name" label={t('Name')} required />
            <Input
                name="description"
                label={t('Description')}
                multiline
                required
            />
            <Box position="relative">
                <Button
                    size="small"
                    variant="outlined"
                    sx={{
                        border: '1px solid #2D2D2D',
                        position: 'absolute',
                        zIndex: 1,
                        insetInlineEnd: '10px',
                    }}
                    onClick={() => {
                        if (AllSelected) {
                            reset((obj) => ({
                                ...obj,
                                permissions_ids: obj?.permissions_ids.map(
                                    (item: PermissionProps) => ({
                                        ...item,
                                        isChecked: false,
                                    }),
                                ),
                            }));
                        } else {
                            reset((obj) => ({
                                ...obj,
                                permissions_ids: obj?.permissions_ids.map(
                                    (item: PermissionProps) => ({
                                        ...item,
                                        isChecked: true,
                                    }),
                                ),
                            }));
                        }
                    }}
                >
                    Select All
                </Button>
            </Box>
            <Column
                maxHeight={'calc(100vh - 600px)'}
                minHeight={'300px'}
                overflow={'auto'}
                px={2}
                gap={2}
            >
                {Permissions?.map((perm, index) => (
                    <Column key={perm.stadium_permission_id}>
                        <CheckboxElement
                            label={perm.name}
                            name={`permissions_ids.${index}.isChecked`}
                        />
                        <Typography variant="caption" color="text.secondary">
                            {perm.description}
                        </Typography>
                    </Column>
                ))}
            </Column>
            <Row gap={2} width="100%">
                <Button fullWidth type="submit" loading={loading}>
                    {t('Save')}
                </Button>
                <Button fullWidth onClick={handleClose} variant="outlined">
                    {t('Cancel')}
                </Button>
            </Row>
        </Paper>
    );
};
