import { FormProvider } from 'react-hook-form';

import { Box, BoxProps, Paper as MuiPaper, PaperProps } from '@mui/material';

import { FormProps } from './form.types';

const Form = (props: FormProps) => {
    const {
        children,
        onSubmit,
        methods,
        Row,
        Column,
        sx,
        Paper = false,
        ...rest
    } = props;
    // const renderReactQueryDevtools = () => {
    //     if (!import.meta.env.DEV) {
    //         return;
    //     }
    //     return (
    //         <DevTool
    //             control={methods.control}
    //             placement="bottom-left"
    //             styles={{ button: { padding: 30 } }}
    //         />
    //     );
    // };

    return (
        <>
            <FormProvider {...methods}>
                <form
                    onSubmit={
                        onSubmit
                            ? methods.handleSubmit(onSubmit)
                            : (e) => {
                                  e.preventDefault;
                              }
                    }
                >
                    {Paper ? (
                        <MuiPaper
                            {...(rest as PaperProps)}
                            sx={{
                                ...sx,
                                ...((Row || Column) && { display: 'flex' }),
                                ...(Column && { flexDirection: 'column' }),
                            }}
                        >
                            {children}
                        </MuiPaper>
                    ) : (
                        <Box
                            {...(rest as BoxProps)}
                            sx={{
                                ...sx,
                                ...((Row || Column) && { display: 'flex' }),
                                ...(Column && { flexDirection: 'column' }),
                            }}
                        >
                            {children}
                        </Box>
                    )}
                </form>
            </FormProvider>
            {/* {renderReactQueryDevtools()} */}
        </>
    );
};

export { Form };
