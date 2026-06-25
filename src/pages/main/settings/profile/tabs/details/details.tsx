import { useForm } from 'react-hook-form';

import { Box, Divider, Typography } from '@mui/material';

import {
    Button,
    Column,
    Dropzone,
    Form,
    Image,
    Input,
    Row,
} from '@/components';
import { Images } from '@/constants';
import { useUpdateProfileMutation } from '@/graphql/types';
import { getErrorMessage, omitKeys } from '@/helpers';
import { useAuth, useTranslation } from '@/hooks';

import { ImageContainer } from './details.styles';
import { formProps } from './details.types';

import { toast } from 'sonner';

export const Details = () => {
    const { User } = useAuth();
    const { t } = useTranslation('Settings');

    const methods = useForm<formProps>({
        defaultValues: {
            email: User?.email.email_value,
            user_name: User?.user_name,
            first_name: User?.first_name,
            last_name: User?.last_name,
            profile_image: User?.profile_image?.url || Images.Avatar,
        },
    });
    const [update, { loading }] = useUpdateProfileMutation();
    const onSubmit = async (input: formProps) => {
        await update({
            variables: {
                input: omitKeys(input, ['email']),
            },
            onCompleted: () => {
                toast.success(t('ProfileDetailsChangedSuccessfully'));
            },
            onError: (error) => getErrorMessage(error),
        });
    };

    return (
        <Form methods={methods} onSubmit={onSubmit}>
            <Column>
                <Box p={3}>
                    <Typography variant="subtitle1">
                        {t('PersonalInfo')}
                    </Typography>
                    <Typography variant="body2" color="GrayText">
                        {t('UpdatePhotoAndDetails')}
                    </Typography>
                </Box>
                <Divider />
                <Box display="flex" p={3}>
                    <Typography flex={1} variant="body1">
                        {t('Name')}
                    </Typography>
                    <Row flex={3} gap={3}>
                        <Input
                            name="last_name"
                            type="text"
                            label={t('LastName')}
                            width="300px"
                            size="small"
                        />
                        <Input
                            name="first_name"
                            type="text"
                            label={t('FirstName')}
                            width="300px"
                            size="small"
                        />
                    </Row>
                </Box>
                <Divider />

                <Box display="flex" p={3}>
                    <Typography flex="1" variant="body1">
                        {t('EmailAddress')}
                    </Typography>
                    <Row flex={3} gap={3}>
                        <Input
                            name="email"
                            type="email"
                            label={t('Email')}
                            width="300px"
                            size="small"
                        />
                    </Row>
                </Box>
                <Divider />
                <Box display="flex" p={3}>
                    <Column flex="1">
                        <Typography variant="body1">
                            {t('YourPhoto')}
                        </Typography>
                        <Typography variant="body2" color="GrayText">
                            {t('ThisWillBeDisplayedOnYourProfile')}
                        </Typography>
                    </Column>
                    <Row flex={3} gap={3}>
                        <ImageContainer>
                            <Image
                                alt="image"
                                height="64px"
                                width="64px"
                                objectFit="fill"
                                borderRadius={'50%'}
                                src={User?.profile_image?.url || Images.Avatar}
                            />
                        </ImageContainer>
                        <Dropzone
                            text={t('ClickToUpload')}
                            name="profile_image"
                            width={200}
                            height={200}
                        />
                    </Row>
                </Box>
                <Divider />
                <Box justifyContent="flex-end" display="flex" p={3} gap={2}>
                    <Button variant="outlined" type="reset">
                        {t('Cancel')}
                    </Button>
                    <Button loading={loading} variant="contained" type="submit">
                        {t('Save')}
                    </Button>
                </Box>
            </Column>
        </Form>
    );
};
