import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { IconButton, Paper, Typography } from '@mui/material';

import { Button, Input, Row } from '@/components';
import { ColorPicker } from '@/components';
import { AcademyGroupsQuery } from '@/graphql/types';
import { useTranslation } from '@/hooks';

export const SideForm = ({
    selected,
    handleClose,
    loadingCreate,
    loadingUpdate,
}: {
    selected?: AcademyGroupsQuery['academyGroups']['data'][0] | null;
    handleClose: () => void;
    loadingCreate?: boolean;
    loadingUpdate?: boolean;
}) => {
    const { t } = useTranslation('Groups');

    return (
        <Paper sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Row alignContent="center" justifyContent="space-between">
                <Typography variant="h5" component="h1">
                    {selected ? t('EditGroup') : t('AddGroup')}
                </Typography>

                <IconButton onClick={handleClose}>
                    <CloseRoundedIcon />
                </IconButton>
            </Row>
            <Row gap={2} alignItems="center">
                <ColorPicker name="color" title="test" />
                <Input name="name" required minLength={3} label={t('name')} />
            </Row>
            <Input
                name="description"
                label={t('description')}
                multiline
                rows={3}
            />
            <Row gap={2} width="100%">
                <Button
                    type="submit"
                    loading={loadingUpdate || loadingCreate}
                    fullWidth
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
