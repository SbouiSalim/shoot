import { FC, Fragment } from 'react';

import ChecklistIcon from '@mui/icons-material/Checklist';
import { Typography } from '@mui/material';

import { useTranslation } from '@/hooks';

import { Container, CustomPaper, Row } from './generalStatistic.styles';
import { generalStatisticsProps } from './generalStatistic.types';

export const GeneralStatistic: FC<generalStatisticsProps> = (props) => {
    const { totalBookings, totalParticipant, totalTartons } = props;
    const { t } = useTranslation('GeneralStatistic');
    const data = [
        {
            title: t('dashboardTotalFields'),
            icon: <ChecklistIcon color="success" />,
            totalNumber: `${totalTartons} ${t('mainAccountFields')}`,
        },
        {
            title: t('dashboardTotalBookings'),
            icon: <ChecklistIcon color="success" />,
            totalNumber: `${totalBookings} ${t('mainAccountBookings')}`,
        },
        {
            title: t('dashboardTotalParticipant'),
            icon: <ChecklistIcon color="success" />,
            totalNumber: `${totalParticipant} ${t('mainAccountParticipant')}`,
        },
    ];
    const renderItem = () => {
        return data.map((item, index) => {
            return (
                <CustomPaper key={index}>
                    <Fragment>
                        <Container>
                            <Row>
                                <Typography
                                    component="span"
                                    flex={1}
                                    variant="h3"
                                    fontWeight="700"
                                >
                                    {item.title}
                                </Typography>
                                {item.icon}
                            </Row>
                            <Typography
                                variant="h4"
                                component="span"
                                fontWeight={400}
                                whiteSpace="nowrap"
                            >
                                {item.totalNumber}
                            </Typography>
                        </Container>
                    </Fragment>
                </CustomPaper>
            );
        });
    };
    return <>{renderItem()}</>;
};
