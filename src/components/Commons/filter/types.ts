/* eslint-disable @typescript-eslint/no-explicit-any */
export type StatusOption = {
    value: string;
    label: string;
};

// Define the form data structure
export type FilterFormValues = {
    startDate: string;
    endDate: string;
    status: string[];
    selected: number | string;
};

// Define props for the hook
export type UseFilterProps = {
    data?: StatusOption[];
    statusOptions?: StatusOption[];
    defaultStatus?: string[];
    placeholder?: string;
    defaultValue?: string;
    setValue?: any;
    filterType?: 'status' | 'date' | 'select';
};

export type FilterItemType =
    | 'date'
    | 'autocomplete'
    | 'checkbox'
    | 'radio'
    | 'switch';

export interface FilterOption extends AutocompleteOption {
    label: string;
    value: string | number;
    id?: string;
    [key: string]: string | number | undefined;
}

export interface BaseFilterItem {
    name: string;
    label: string;
    minWidth?: number | string;
    maxWidth?: number | string;
}

export interface DateFilterItem extends BaseFilterItem {
    type: 'date';
    defaultValue?: string;
}

export type AutocompleteOption = {
    label: string;
    value: string | number;
    id?: string;
    [key: string]: string | number | undefined;
};

export type GetOptionLabel = (option: AutocompleteOption) => string;
export type GetOptionValue = (option: AutocompleteOption) => string;

export interface AutocompleteFilterItem extends BaseFilterItem {
    type: 'autocomplete';
    multiple?: boolean;
    options: AutocompleteOption[];
    labelKey?: string | GetOptionLabel;
    valueKey?: string | GetOptionValue;
    defaultValue?: string | string[];
}

export interface CheckboxFilterItem extends BaseFilterItem {
    type: 'checkbox';
    options: FilterOption[];
    defaultValue?: string[];
}

export interface RadioFilterItem extends BaseFilterItem {
    type: 'radio';
    options: FilterOption[];
    defaultValue?: string;
}

export interface FilterItem {
    name: string;
    label: string;
    minWidth?: number | string;
    maxWidth?: number | string;
    type: FilterItemType;
    isExternal?: boolean;
    formatValue?: (value: unknown) => string | string[] | null;
    formatLabel?: (label: unknown) => string;
    updateOnChange?: boolean;
    options: FilterOption[];
    multiple?: boolean;
    labelKey?: string | GetOptionLabel;
    valueKey?: string | GetOptionValue;
    defaultValue?: string | string[] | boolean;
    views?: ('year' | 'month' | 'day')[];
}

export interface FilterValues {
    [key: string]: string | string[] | null | boolean;
}

export interface FilterProps {
    items: FilterItem[];
    onChange?: (values: FilterValues) => void;
    title?: string;
    menuWidth?: number;
    externalFiltersPosition?: 'start' | 'end';
    Index?: number;
}
