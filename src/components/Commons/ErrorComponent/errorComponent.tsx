import { FC } from 'react';

import Box from '@mui/material/Box';

import { Container, Message, Title } from './errorComponent.styles';
import { ErrorComponentProps } from './errorComponent.types';

import { Image } from '../Image';

const ErrorComponent: FC<ErrorComponentProps> = (props) => {
    const { image, sizeImage, title, message } = props;
    return (
        <Container>
            <Image
                alt="image"
                src={image}
                width={sizeImage || 300}
                height={sizeImage || 300}
            />
            <Box p={4}>
                <Title variant="body1">{title}</Title>
                <Message mt={2} variant="body1">
                    {message}
                </Message>
            </Box>
        </Container>
    );
};

export { ErrorComponent };
