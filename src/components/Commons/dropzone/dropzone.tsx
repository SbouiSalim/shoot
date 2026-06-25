import { forwardRef, useCallback, useState } from 'react';

import { Controller, useFormContext, useWatch } from 'react-hook-form';

import DeleteIcon from '@mui/icons-material/Delete';
import { Box, IconButton, Radio, Typography, useTheme } from '@mui/material';

import { Svgs } from '@/constants';
import { uuid } from '@/helpers';
import { useTranslation } from '@/hooks';

import { FileProps, FilesDropzoneProps, FilesProps } from './dropzone.types';

import { Image } from '..';
import { useDropzone } from 'react-dropzone';

const Dropzone = forwardRef((props: FilesDropzoneProps, ref) => {
    const {
        name,
        rules,
        height,
        width,
        stretch,
        multiFilesView,
        required,
        sx,
        multiple = false,
        disabled,
        accept,
        text,
        gridTemplateMultipleFiles,
        coverPhotoId,
        handleCoverPhotoSelect,
        maxFiles = 5,
    } = props;
    const { control, setValue } = useFormContext();
    const files = useWatch({ control, name });
    const [fileLimitError, setFileLimitError] = useState<string | null>(null);
    const { t } = useTranslation('Validation');
    const theme = useTheme();

    const onDrop = useCallback(
        (acceptedFiles: Array<File>) => {
            if (acceptedFiles?.length > 0) {
                if (multiple) {
                    if (files.length + acceptedFiles.length > maxFiles) {
                        setFileLimitError(
                            `You can only upload a maximum of ${maxFiles} files.`,
                        );
                        return;
                    }

                    const newFiles = acceptedFiles.map((item) => {
                        const newFile: FilesProps = Object.assign(item, {
                            preview: URL.createObjectURL(item),
                            id: uuid(),
                        });
                        return newFile;
                    });

                    setValue(name, [...files, ...newFiles]);
                } else {
                    const newFile = Object.assign(acceptedFiles[0], {
                        preview: URL.createObjectURL(acceptedFiles[0]),
                        id: uuid(),
                    });
                    setValue(name, newFile);
                }
                setFileLimitError(null); // Clear error when files are successfully added
            }
        },
        [files, multiple, maxFiles, name, setValue],
    );

    const handleDeleteFile = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        const updatedFiles = files.filter(
            (file: File & { id: string }) => file.id !== id,
        );
        setValue(name, updatedFiles);
        if (coverPhotoId === id) {
            setValue(coverPhotoId, null);
        }
    };

    const { getRootProps, getInputProps } = useDropzone({
        onDrop,
        accept,
        multiple,
        disabled,
    });

    const renderContent = (value: FileProps) => {
        if (value && !multiple) {
            const image = typeof value === 'string' ? value : value.preview;
            return (
                <Box position="relative" width="100%" height="100%">
                    {image ? (
                        <Image
                            src={image}
                            height="100%"
                            width="100%"
                            alt={value?.name}
                            objectFit="cover"
                        />
                    ) : (
                        <Box
                            display="flex"
                            flexDirection="column"
                            alignItems="center"
                            marginTop={10}
                        ></Box>
                    )}
                </Box>
            );
        }
        if (files?.length > 0) {
            return (
                <Box
                    sx={
                        multiFilesView
                            ? {
                                  display: 'flex',
                                  flexDirection: 'column',
                              }
                            : {
                                  display: 'grid',
                                  gridTemplateColumns:
                                      gridTemplateMultipleFiles,
                                  gap: '10px',
                              }
                    }
                >
                    {files.map(
                        (file: File & { id: string; preview: string }) => {
                            return (
                                <Box key={file?.id || ''} position="relative">
                                    <Box
                                        display="flex"
                                        alignItems="center"
                                        justifyContent="space-between"
                                        position="absolute"
                                        top={5}
                                        width="100%"
                                    >
                                        <IconButton
                                            onClick={(e) =>
                                                handleDeleteFile(e, file.id)
                                            }
                                            sx={{
                                                padding: '5px',
                                                border: `2px solid ${theme.palette.primary.dark}`,
                                            }}
                                            aria-label="Delete"
                                        >
                                            <DeleteIcon
                                                sx={{
                                                    color: theme.palette.primary
                                                        .main,
                                                }}
                                            />
                                        </IconButton>
                                        {/* Radio button to choose the cover photo */}
                                        {handleCoverPhotoSelect && (
                                            <Radio
                                                checked={
                                                    coverPhotoId === file.id
                                                }
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleCoverPhotoSelect?.(
                                                        file.id,
                                                    );
                                                }}
                                                value={file.id}
                                                name="coverPhoto"
                                            />
                                        )}
                                    </Box>
                                    <Image
                                        height="150px"
                                        objectFit="cover"
                                        alt={file?.name}
                                        src={file?.preview}
                                        width="100%"
                                    />
                                </Box>
                            );
                        },
                    )}
                </Box>
            );
        }
        return (
            <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                gap={1}
            >
                <Svgs.UploadIcon />
                {text}
            </Box>
        );
    };

    return (
        <Controller
            control={control}
            name={name}
            rules={{
                ...(required && { required: t('Required') }),

                ...rules,
            }}
            render={({ fieldState: { error }, field: { value } }) => (
                <Box
                    sx={{
                        flex: stretch ? 1 : 'none',
                        minHeight: height,
                        width,
                        transition: 'all .5s',
                        ...sx,
                    }}
                >
                    <Box
                        {...getRootProps()}
                        ref={ref}
                        sx={(theme) => ({
                            backgroundColor: 'rgba(138, 21, 56, 0.05)',
                            border: `2px dashed ${theme.palette.primary.light}`,
                            textAlign: 'center',
                            cursor: 'pointer',
                            borderRadius: '6px',
                            padding: '12px',
                            flex: 1,
                            justifyContent: 'center',
                            width: width || 'auto%',
                            height: height || '100%',
                        })}
                    >
                        <input {...getInputProps()} />
                        {renderContent(value)}
                    </Box>
                    <Typography color="error.main" variant="caption">
                        {error?.message}
                    </Typography>
                    {fileLimitError && (
                        <Typography color="error.main" variant="caption">
                            {fileLimitError}
                        </Typography>
                    )}
                </Box>
            )}
        />
    );
});

export { Dropzone };
