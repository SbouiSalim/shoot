import { useEffect, useMemo, useState } from 'react';

import CloseIcon from '@mui/icons-material/Close';
import FilterListIcon from '@mui/icons-material/FilterList';
import {
    Autocomplete,
    Box,
    Button,
    Checkbox,
    Chip,
    Divider,
    FormControlLabel,
    IconButton,
    Popper,
    PopperProps,
    Radio,
    RadioGroup,
    Switch,
    TextField,
    Tooltip,
    Typography,
} from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';

import {
    FilterActions,
    FilterButton,
    FilterContainer,
    FilterContent,
    FilterHeader,
    FilterItemContainer,
} from './styles';

import {
    AutocompleteOption,
    FilterItem,
    FilterProps,
    FilterValues,
} from './types';

import { useQueryParams, useQueryUpdate, useTranslation } from '@/hooks';

import { Column, Row } from '../Flex';

import dayjs from 'dayjs';

const CustomPopper = function CustomPopper(
    props: PopperProps & { isExternal?: boolean },
) {
    return (
        <Popper
            {...props}
            modifiers={[
                {
                    name: 'preventOverflow',
                    enabled: true,
                    options: {
                        altAxis: true,
                        altBoundary: true,
                        padding: 8,
                        rootBoundary: 'viewport',
                        tether: false,
                    },
                },
                {
                    name: 'flip',
                    enabled: true,
                    options: {
                        padding: 8,
                        fallbackPlacements: ['bottom-start', 'top-start'],
                    },
                },
                {
                    name: 'arrow',
                    enabled: false,
                },
            ]}
            placement="bottom-start"
            sx={{
                width: props.isExternal ? 'auto !important' : undefined,
                '& .MuiPaper-root': {
                    width: props.isExternal ? 300 : undefined,
                },
            }}
        >
            {props.children}
        </Popper>
    );
};

export const Filter = ({
    items: rawItems,
    title,
    menuWidth,
    onChange,
    externalFiltersPosition = 'end',
}: FilterProps) => {
    const { t } = useTranslation('Components');
    const [isOpen, setIsOpen] = useState(false);
    const updateQuery = useQueryUpdate();
    const queryParams = useQueryParams();
    const [values, setValues] = useState<FilterValues>({});

    // Transform items to include translations using useMemo
    const items = useMemo(
        () =>
            rawItems.map((item) => ({
                ...item,
                label: `${item.label}`,
            })),
        [rawItems, t],
    );

    const externalItems = useMemo(
        () => items.filter((item) => item.isExternal),
        [items],
    );
    const internalItems = useMemo(
        () => items.filter((item) => !item.isExternal),
        [items],
    );

    // Initialize values from query params
    useEffect(() => {
        const initialValues: FilterValues = {};
        rawItems.forEach((item) => {
            const queryValue = queryParams[item.name];
            if (queryValue) {
                switch (item.type) {
                    case 'checkbox':
                        const validValues =
                            item.options?.map((opt) => String(opt.value)) || [];
                        initialValues[item.name] = queryValue
                            .split(',')
                            .filter((v: string) => validValues.includes(v));
                        break;
                    case 'radio':
                        if (
                            item.options?.some(
                                (opt) => String(opt.value) === queryValue,
                            )
                        ) {
                            initialValues[item.name] = queryValue;
                        }
                        break;
                    case 'autocomplete':
                        if (item.multiple) {
                            const validOptions =
                                item.options?.map((opt) =>
                                    typeof item.valueKey === 'function'
                                        ? item.valueKey(opt)
                                        : String(opt[item.valueKey || 'value']),
                                ) || [];
                            initialValues[item.name] = queryValue
                                .split(',')
                                .filter((v: string) =>
                                    validOptions.includes(v),
                                );
                        } else {
                            initialValues[item.name] = queryValue;
                        }
                        break;
                    case 'date':
                        if (dayjs(queryValue).isValid()) {
                            initialValues[item.name] = queryValue;
                        }
                        break;
                    case 'switch':
                        initialValues[item.name] = queryValue;
                        break;
                }
            } else if (item.defaultValue !== undefined) {
                initialValues[item.name] = item.defaultValue;
            }
        });
        setValues(initialValues);
    }, [queryParams, rawItems]);

    const handleValueChange = (
        name: string,
        value: unknown,
        item: FilterItem,
    ) => {
        const formattedValue = item.formatValue
            ? item.formatValue(value)
            : (value as string | string[] | null | boolean);
        setValues((prev) => ({
            ...prev,
            [name]: formattedValue,
        }));

        if (item.updateOnChange) {
            const queryUpdates: FilterValues = {
                [name]: Array.isArray(formattedValue)
                    ? formattedValue.length > 0
                        ? formattedValue.join(',')
                        : null
                    : formattedValue || null,
            };
            updateQuery(queryUpdates);
            onChange?.(queryUpdates);
        }
    };

    const handleApply = () => {
        const queryUpdates: FilterValues = {
            page: '1',
        };
        Object.entries(values).forEach(([key, value]) => {
            if (Array.isArray(value)) {
                queryUpdates[key] = value.length > 0 ? value.join(',') : null;
            } else {
                queryUpdates[key] = value || null;
            }
        });
        updateQuery(queryUpdates);
        onChange?.(queryUpdates);
        setIsOpen(false);
    };

    const handleClear = () => {
        const queryUpdates: FilterValues = {
            page: '1',
        };
        items.forEach((item) => {
            queryUpdates[item.name] = null;
        });
        updateQuery(queryUpdates);
        onChange?.(queryUpdates);
        setValues({});
        setIsOpen(false);
    };

    const renderFilterItem = (item: FilterItem) => {
        const value = values[item.name];
        const isExternal = item.isExternal;

        switch (item.type) {
            case 'date':
                return (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                            label={item.label}
                            value={value ? dayjs(value as string) : null}
                            onChange={(date) =>
                                handleValueChange(
                                    item.name,
                                    date?.toISOString() || null,
                                    { ...item, updateOnChange: isExternal },
                                )
                            }
                            slotProps={{
                                textField: {
                                    size: 'small',
                                    fullWidth: true,
                                },
                            }}
                            views={item.views}
                        />
                    </LocalizationProvider>
                );

            case 'autocomplete': {
                const options = item.options;
                const getLabel = (option: AutocompleteOption): string => {
                    if (item.formatLabel) {
                        return item.formatLabel(option);
                    }
                    if (typeof item.labelKey === 'function') {
                        return item.labelKey(option);
                    }
                    return option[item.labelKey || 'label'] as string;
                };

                const getValue = (option: AutocompleteOption): string => {
                    if (item.formatValue) {
                        const formatted = item.formatValue(option);
                        return Array.isArray(formatted)
                            ? formatted[0] || ''
                            : formatted || '';
                    }
                    if (typeof item.valueKey === 'function') {
                        return item.valueKey(option);
                    }
                    return String(option[item.valueKey || 'value']);
                };

                const selectedOptions = item.multiple
                    ? options.filter((opt) =>
                          Array.isArray(value)
                              ? value.includes(getValue(opt))
                              : false,
                      )
                    : options.find((opt) => getValue(opt) === value) || null;

                return (
                    <Column gap="3px">
                        {!isExternal && (
                            <Typography variant="subtitle2">
                                {item?.label}
                            </Typography>
                        )}
                        <Autocomplete
                            multiple={item.multiple}
                            options={options}
                            value={selectedOptions}
                            limitTags={2}
                            size="small"
                            disablePortal={!isExternal}
                            disableCloseOnSelect={item.multiple}
                            PopperComponent={(props) => (
                                <CustomPopper
                                    {...props}
                                    isExternal={isExternal}
                                />
                            )}
                            onChange={(_, newValue) => {
                                const updatedValue = Array.isArray(newValue)
                                    ? newValue.map((v) => getValue(v))
                                    : newValue
                                      ? getValue(newValue)
                                      : null;
                                handleValueChange(item.name, updatedValue, {
                                    ...item,
                                    updateOnChange: isExternal,
                                });
                            }}
                            getOptionLabel={getLabel}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label={isExternal ? item.label : undefined}
                                    size="small"
                                    sx={{
                                        minWidth: isExternal ? 200 : undefined,
                                    }}
                                />
                            )}
                            renderTags={(tagValue, getTagProps) => {
                                const numTags = tagValue.length;
                                const tagsToShow = tagValue.slice(0, 2);
                                return (
                                    <>
                                        {tagsToShow.map((option, index) => (
                                            <Chip
                                                {...getTagProps({ index })}
                                                key={getValue(option)}
                                                label={getLabel(option)}
                                                size="small"
                                                onDelete={undefined}
                                                sx={{
                                                    height: 24,
                                                    backgroundColor:
                                                        'action.selected',
                                                    '& .MuiChip-label': {
                                                        padding: '0 8px',
                                                        whiteSpace: 'nowrap',
                                                        overflow: 'hidden',
                                                        textOverflow:
                                                            'ellipsis',
                                                        maxWidth: 150,
                                                    },
                                                }}
                                            />
                                        ))}
                                        {numTags > 2 && (
                                            <Tooltip
                                                title={tagValue
                                                    .slice(2)
                                                    .map((option) =>
                                                        getLabel(option),
                                                    )
                                                    .join(', ')}
                                            >
                                                <Chip
                                                    size="small"
                                                    label={`+${numTags - 2}`}
                                                    sx={{
                                                        height: 24,
                                                        minWidth: 32,
                                                        backgroundColor:
                                                            'action.selected',
                                                        '& .MuiChip-label': {
                                                            padding: '0 8px',
                                                        },
                                                    }}
                                                />
                                            </Tooltip>
                                        )}
                                    </>
                                );
                            }}
                        />
                    </Column>
                );
            }

            case 'checkbox':
                return (
                    <>
                        {!isExternal && (
                            <Row
                                justifyContent="space-between"
                                alignItems="center"
                            >
                                <Typography variant="subtitle2">
                                    {item.label}
                                </Typography>
                                {Array.isArray(value) && value.length > 0 && (
                                    <Button
                                        size="small"
                                        onClick={() =>
                                            handleValueChange(item.name, [], {
                                                ...item,
                                                updateOnChange: isExternal,
                                            })
                                        }
                                    >
                                        {t('Clear')}
                                    </Button>
                                )}
                            </Row>
                        )}
                        {item.options.map((option) => (
                            <FormControlLabel
                                key={option.id || option.value}
                                control={
                                    <Checkbox
                                        checked={
                                            Array.isArray(value) &&
                                            value.includes(String(option.value))
                                        }
                                        onChange={(e) => {
                                            const currentValue = Array.isArray(
                                                value,
                                            )
                                                ? value
                                                : [];
                                            const optionValue = String(
                                                option.value,
                                            );
                                            const validValues =
                                                item.options.map((opt) =>
                                                    String(opt.value),
                                                );

                                            let newValue: string[];
                                            if (e.target.checked) {
                                                newValue =
                                                    validValues.includes(
                                                        optionValue,
                                                    ) &&
                                                    !currentValue.includes(
                                                        optionValue,
                                                    )
                                                        ? [
                                                              ...currentValue,
                                                              optionValue,
                                                          ]
                                                        : currentValue;
                                            } else {
                                                newValue = currentValue.filter(
                                                    (v) => v !== optionValue,
                                                );
                                            }

                                            handleValueChange(
                                                item.name,
                                                newValue,
                                                {
                                                    ...item,
                                                    updateOnChange: isExternal,
                                                },
                                            );
                                        }}
                                    />
                                }
                                label={option.label}
                            />
                        ))}
                    </>
                );

            case 'radio':
                return (
                    <>
                        {!isExternal && (
                            <Row
                                justifyContent="space-between"
                                alignItems="center"
                            >
                                <Typography variant="subtitle2">
                                    {item.label}
                                </Typography>
                                {value && (
                                    <Button
                                        size="small"
                                        onClick={() =>
                                            handleValueChange(item.name, '', {
                                                ...item,
                                                updateOnChange: isExternal,
                                            })
                                        }
                                    >
                                        {t('Clear')}
                                    </Button>
                                )}
                            </Row>
                        )}
                        <RadioGroup
                            value={value || ''}
                            onChange={(e) =>
                                handleValueChange(item.name, e.target.value, {
                                    ...item,
                                    updateOnChange: isExternal,
                                })
                            }
                        >
                            {item.options.map((option) => (
                                <FormControlLabel
                                    key={option.id || option.value}
                                    value={option.value}
                                    control={<Radio />}
                                    label={option.label}
                                />
                            ))}
                        </RadioGroup>
                    </>
                );

            case 'switch':
                return (
                    <>
                        {!isExternal && (
                            <Row
                                alignItems="center"
                                gap={1}
                                justifyContent="space-between"
                            >
                                <Typography variant="subtitle2">
                                    {item.label}
                                </Typography>
                                <FormControlLabel
                                    control={
                                        <Switch
                                            checked={
                                                value === true ||
                                                value === 'true'
                                            }
                                            onChange={(_, checked) =>
                                                handleValueChange(
                                                    item.name,
                                                    checked ? 'true' : 'false',
                                                    {
                                                        ...item,
                                                        updateOnChange: true,
                                                    },
                                                )
                                            }
                                        />
                                    }
                                    label=""
                                    sx={{ margin: 0 }}
                                />
                            </Row>
                        )}
                        {isExternal && (
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={
                                            value === true || value === 'true'
                                        }
                                        onChange={(_, checked) =>
                                            handleValueChange(
                                                item.name,
                                                checked ? 'true' : 'false',
                                                {
                                                    ...item,
                                                    updateOnChange: isExternal,
                                                },
                                            )
                                        }
                                    />
                                }
                                label={item.label}
                                sx={{
                                    margin: 0,
                                    minWidth: 200,
                                }}
                            />
                        )}
                    </>
                );
            default:
                return null;
        }
    };

    // Render internal filter items with dividers between them
    const renderInternalItems = () => {
        return internalItems.map((item, index) => (
            <Box key={index}>
                <FilterItemContainer>
                    {renderFilterItem(item)}
                </FilterItemContainer>
                {index < internalItems.length - 1 && (
                    <Divider sx={{ my: 1.5 }} />
                )}
            </Box>
        ));
    };

    const hasInternalItems = internalItems.length > 0;

    return (
        <Row gap={2} alignItems="center">
            {externalFiltersPosition === 'start' &&
                externalItems.map((item) => (
                    <Box
                        key={item.name}
                        sx={{
                            minWidth: item.minWidth,
                            maxWidth: item.maxWidth,
                        }}
                    >
                        {renderFilterItem(item)}
                    </Box>
                ))}

            {hasInternalItems && (
                <div style={{ position: 'relative' }}>
                    <FilterButton onClick={() => setIsOpen(!isOpen)}>
                        <FilterListIcon />
                        <Typography>{title || t('Filter')}</Typography>
                    </FilterButton>

                    {isOpen && (
                        <FilterContainer $width={menuWidth}>
                            <FilterHeader>
                                <Typography
                                    variant="subtitle1"
                                    fontWeight={600}
                                >
                                    {title || t('Filter')}
                                </Typography>
                                <IconButton
                                    size="small"
                                    onClick={() => setIsOpen(false)}
                                    sx={{ marginEnd: -1 }}
                                >
                                    <CloseIcon fontSize="small" />
                                </IconButton>
                            </FilterHeader>
                            <FilterContent>
                                {renderInternalItems()}
                            </FilterContent>
                            <FilterActions>
                                <Button
                                    variant="outlined"
                                    size="small"
                                    onClick={handleClear}
                                >
                                    {t('Clear')}
                                </Button>
                                <Button
                                    variant="contained"
                                    size="small"
                                    onClick={handleApply}
                                >
                                    {t('Apply')}
                                </Button>
                            </FilterActions>
                        </FilterContainer>
                    )}
                </div>
            )}

            {externalFiltersPosition === 'end' &&
                externalItems.map((item) => (
                    <Box
                        key={item.name}
                        sx={{
                            minWidth: item.minWidth,
                            maxWidth: item.maxWidth,
                        }}
                    >
                        {renderFilterItem(item)}
                    </Box>
                ))}
        </Row>
    );
};
