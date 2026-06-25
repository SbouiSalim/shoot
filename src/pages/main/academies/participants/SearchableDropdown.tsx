import { useRef, useState } from 'react';

import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ClearIcon from '@mui/icons-material/Clear';
import SearchIcon from '@mui/icons-material/Search';
import {
    Box,
    ClickAwayListener,
    IconButton,
    Popper,
    Typography,
} from '@mui/material';

import { Button, Input, Row } from '@/components';
import { useTheme } from '@/hooks';

const SearchableDropdown = ({
    options,
    value,
    onChange,
    label,
    error,
    t,
    name,
    setSortAsc,
    sortAsc,
}: {
    options: { value: string; label: string }[];
    value: string;
    onChange: (value: string) => void;
    label: string;
    error?: string;
    t: (key: string) => string;
    name: string;
    setSortAsc: (value: boolean) => void;
    sortAsc: boolean;
}) => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const popperRef = useRef(null);
    const { darkMode } = useTheme();
    const handleToggleDropdown = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl((prev) => (prev ? null : event.currentTarget));
        setTimeout(() => {
            document.getElementById('search-input')?.focus();
        }, 100);
    };

    const handleCloseDropdown = () => {
        setAnchorEl(null);
    };

    const clearSelectedValue = () => {
        onChange('');
    };

    return (
        <ClickAwayListener onClickAway={handleCloseDropdown}>
            <Box sx={{ position: 'relative', width: '100%' }}>
                <Button
                    variant="outlined"
                    onClick={handleToggleDropdown}
                    sx={{
                        color: darkMode ? 'white' : 'black',
                        border: darkMode
                            ? '1px solid #ffffff30'
                            : '1px solid grey',
                        width: '100%',
                        borderRadius: 2,
                        justifyContent: 'space-between',
                        borderColor: error
                            ? 'error.main'
                            : darkMode
                              ? '#ffffff30'
                              : 'grey.300',
                    }}
                    endIcon={<ArrowDropDownIcon />}
                    size="medium"
                >
                    {options.find((option) => option.value === value)?.label ||
                        label}
                </Button>
                {value && (
                    <IconButton
                        onClick={clearSelectedValue}
                        sx={{
                            position: 'absolute',
                            right: 8,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: darkMode ? 'white' : 'black',
                        }}
                        size="small"
                    >
                        <ClearIcon />
                    </IconButton>
                )}

                <Popper
                    open={Boolean(anchorEl)}
                    anchorEl={anchorEl}
                    placement="bottom-start"
                    disablePortal
                    modifiers={[
                        {
                            name: 'preventOverflow',
                            options: {
                                boundary: 'window',
                            },
                        },
                    ]}
                    ref={popperRef}
                    sx={{
                        zIndex: 1300,
                        bgcolor: darkMode ? '#333' : '#fff',
                        color: darkMode ? 'white' : 'black',
                        boxShadow: 3,
                        borderRadius: 1,
                        mt: 1,
                        maxWidth: '300px',
                        width: '100%',
                    }}
                >
                    <Box sx={{ p: 1 }}>
                        <Row gap={1} alignItems="center">
                            <Input
                                id="search-input"
                                name={name}
                                placeholder={t('Search')}
                                size="small"
                                startAdornment={<SearchIcon />}
                                sx={{
                                    height: '40px',
                                    borderRadius: 2,
                                    backgroundColor: darkMode
                                        ? '#333'
                                        : '#f9f9f9',
                                    color: darkMode ? 'white' : 'black',
                                    width: '100%',
                                }}
                            />
                            <IconButton
                                onClick={() => setSortAsc(!sortAsc)}
                                sx={{
                                    color: darkMode ? 'white' : 'black',
                                    border: darkMode
                                        ? '1px solid #ffffff30'
                                        : '1px solid grey',
                                    borderRadius: 2,
                                    height: '40px',
                                    width: '40px',
                                }}
                                size="small"
                            >
                                {sortAsc ? (
                                    <ArrowUpwardIcon />
                                ) : (
                                    <ArrowDownwardIcon />
                                )}
                            </IconButton>
                        </Row>
                    </Box>
                    <Box sx={{ maxHeight: '200px', overflowY: 'auto', p: 1 }}>
                        {options.map((option) => (
                            <Box
                                key={option.value}
                                sx={{
                                    p: 1,
                                    cursor: 'pointer',
                                    borderRadius: 1,
                                    backgroundColor: darkMode ? '#444' : '#fff',
                                    color: darkMode ? 'white' : 'black',
                                    '&:hover': {
                                        backgroundColor: darkMode
                                            ? 'grey.700'
                                            : 'grey.200',
                                    },
                                }}
                                onClick={() => {
                                    onChange(option.value);
                                    setAnchorEl(null);
                                }}
                            >
                                {option.label}
                            </Box>
                        ))}
                    </Box>
                </Popper>

                {error && (
                    <Typography
                        color="error"
                        variant="caption"
                        sx={{ mt: 0.5 }}
                    >
                        {error}
                    </Typography>
                )}
            </Box>
        </ClickAwayListener>
    );
};

export default SearchableDropdown;
