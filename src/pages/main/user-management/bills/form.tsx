import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { IconButton, Paper, Typography } from '@mui/material';

import { Button, DatePicker, Input, Row, Select } from '@/components';
import { GetBillsByEmployeeQuery } from '@/graphql/types';
import { useTranslation } from '@/hooks';

export const SideForm = ({
    selected,
    handleClose,
    loadingCreate,
    loadingUpdate,
}: {
    selected?: GetBillsByEmployeeQuery['stadiumBills']['data'][0] | null;
    handleClose: () => void;
    loadingCreate?: boolean;
    loadingUpdate?: boolean;
}) => {
    const { t } = useTranslation('Bills');

    return (
        <Paper sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Row alignContent="center" justifyContent="space-between">
                <Typography variant="h5" component="h1">
                    {selected ? t('EditBill') : t('AddBill')}
                </Typography>

                <IconButton onClick={handleClose}>
                    <CloseRoundedIcon />
                </IconButton>
            </Row>
            <Row gap={2} alignItems="center">
                <Input
                    name="amount_to_pay"
                    required
                    type="string"
                    placeholder={t('AmountToPay')}
                    defaultValue={selected?.amount_to_pay || ''}
                    size="small"
                />
            </Row>
            <Row gap={2} alignItems="center">
                <Select
                    name="payment_status"
                    label={t('PaymentStatus')}
                    required
                    data={[
                        { id: 'PAID', name: t('PAID') },
                        { id: 'PENDING', name: t('PENDING') },
                        {
                            id: 'IGNORED',
                            name: t('IGNORED'),
                        },
                    ]}
                    getOptionLabel={(item) => item.name}
                    getOptionValue={(item) => item.id}
                    size="small"
                />
            </Row>
            <Row gap={2} alignItems="center">
                <Select
                    name="type"
                    label={t('Type')}
                    required
                    data={[
                        {
                            id: 'EMPLOYEE_BONUS_BILL',
                            name: t('EMPLOYEE_BONUS_BILL'),
                        },
                        {
                            id: 'EMPLOYEE_PAYMENT_BILL',
                            name: t('EMPLOYEE_PAYMENT_BILL'),
                        },
                    ]}
                    getOptionLabel={(item) => item.name}
                    getOptionValue={(item) => item.id}
                    size="small"
                />
            </Row>
            <Row gap={2} alignItems="center">
                <DatePicker
                    name="month"
                    variant="outlined"
                    size="small"
                    label={t('Month')}
                    required
                    views={['month']}
                />
                <DatePicker
                    name="year"
                    variant="outlined"
                    size="small"
                    label={t('Year')}
                    required
                    views={['year']}
                />
            </Row>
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
