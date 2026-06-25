import { useState } from 'react';

import { useNavigate, useParams } from 'react-router-dom';

import AddRoundedIcon from '@mui/icons-material/AddRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import { Fab, Typography } from '@mui/material';

import { BackButton, Button, Column, Container, Row } from '@/components';
import {
    useAcademyGroupQuery,
    useAcademyParticipantsQuery,
} from '@/graphql/types';
import { useQueryParams, useTranslation } from '@/hooks';
import { FormAddEvents } from '@/pages/main/academies/groups/group/form';

import Events from './panels/events';
import { Participants } from './panels/participants';

export const Group = () => {
    const { t } = useTranslation('Groups');
    const {
        page2 = 1,
        page1 = 1,
        limit2 = 10,
        limit1 = 10,
        query2,
        query1,
        status: status1,
        status2,
    } = useQueryParams();
    const [visibility, setVisibility] = useState<boolean>(false);
    const navigate = useNavigate();
    const { id } = useParams();

    const { data, loading, refetch } = useAcademyGroupQuery({
        variables: {
            uniqueInput: { id: id || '' },
            paginationInput: {
                limit: +limit2,
                page: +page2,
            },
            stadiumEventFindOptionsInput: {
                searchOption: query2
                    ? {
                          fields: ['name', 'description'],
                          value: query2,
                      }
                    : undefined,
                filterOptions: [
                    {
                        field: 'status',
                        values: status2?.split(','),
                    },
                ],
            },
        },
        fetchPolicy: 'cache-and-network',
    });
    const {
        data: dataParticipants,
        loading: loadingParticipant,
        refetch: refetchParticipant,
    } = useAcademyParticipantsQuery({
        variables: {
            paginationInput: {
                limit: +limit1,
                page: +page1,
            },
            academyParticipantFindOptionsInput: {
                searchOption: query1
                    ? {
                          fields: [
                              'guardian_identifier',
                              'guardian_last_name',
                              'guardian_name',
                              'guardian_phone',
                              'name',
                              'last_name',
                              'guardian_second_phone',
                          ],
                          value: query1,
                      }
                    : undefined,
                filterOptions: [
                    {
                        field: 'academy_group_id',
                        values: [id ?? ''],
                    },
                    {
                        field: 'status',
                        values: status1?.split(','),
                    },
                ],
            },
        },
        fetchPolicy: 'cache-and-network',
    });

    const onCloseForm = () => {
        setVisibility(false);
    };

    const onClick = () => {
        setVisibility(!visibility);
    };

    const handleEditRedirect = () => {
        navigate(`/academies/groups/edit/${id}`);
    };

    return (
        <Column gap={3} position="relative" sx={{ minHeight: '100vh' }}>
            <Row justifyContent="space-between" alignItems="center">
                <BackButton />
                <Row alignItems="center" gap={1}>
                    <Typography variant="h4" fontWeight="bold">
                        {t('GroupDetails')}
                    </Typography>
                </Row>
                <Button
                    variant="contained"
                    onClick={onClick}
                    startIcon={
                        !visibility ? <AddRoundedIcon /> : <CloseRoundedIcon />
                    }
                >
                    {visibility ? t('Close') : t('AddEvent')}
                </Button>
            </Row>
            <Container visibilityLeft={!!visibility} flexLeft={1} flexRight={1}>
                <Column gap={3}>
                    <Column gap={3}>
                        <Events
                            data={
                                data?.academyGroup?.stadium_events?.data || []
                            }
                            loading={loading}
                            count={
                                data?.academyGroup?.stadium_events?.pageInfo
                                    .pageCount || 0
                            }
                            refetch={refetch}
                        />
                    </Column>
                    <Column gap={3}>
                        <Participants
                            refetch={refetchParticipant}
                            data={
                                dataParticipants?.academyParticipants?.data ||
                                []
                            }
                            loading={loadingParticipant}
                            count={
                                dataParticipants?.academyParticipants?.pageInfo
                                    .pageCount || 0
                            }
                        />
                    </Column>
                </Column>
                <FormAddEvents
                    textButton={t('BookNow')}
                    loading={loading}
                    refetch={refetch}
                    open={visibility}
                    handleClose={onCloseForm}
                    academyGroupId={id}
                />
            </Container>
            <Fab
                color="secondary"
                aria-label="edit"
                onClick={handleEditRedirect}
                sx={{
                    position: 'fixed',
                    bottom: 16,
                    right: 16,
                }}
            >
                <EditRoundedIcon />
            </Fab>
        </Column>
    );
};
