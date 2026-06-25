import { FC } from 'react';

//material
import { Typography } from '@mui/material';

import { Container } from './empty.styles';
import { EmptyProps } from './empty.types';

import { Image } from '../Image';

const Empty: FC<EmptyProps> = (props) => {
    const { image, sizeImage, title, message, height, background } = props;
    return (
        <Container height={height} background={background}>
            <Image
                src={image}
                width={sizeImage}
                height={sizeImage}
                alt="image"
            />
            <Typography
                color="text.primary"
                mt={4}
                variant="h3"
                width={400}
                textAlign="center"
            >
                {title}
            </Typography>
            <Typography
                mt={2}
                fontSize={14}
                color="#888888"
                textAlign="center"
                width={400}
            >
                {message}
            </Typography>
        </Container>
    );
};
export { Empty };
