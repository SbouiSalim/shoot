import { FieldPath, FieldValues, RegisterOptions } from 'react-hook-form';

export type GoogleMapsProps<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
    nameLng: TName;
    nameLat: TName;
    rules?: Omit<
        RegisterOptions<TFieldValues, TName>,
        'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'
    >;
    label?: string;
    className?: string;
    minWidth?: number | string;
    fullWidth?: boolean;
    helperText?: string | null;
    height?: number | string;
    loading?: boolean;
    places?: Taddress[];
    readOnly?: boolean;
    nameAddress?: TName;
};
export type Libraries = (
    | 'drawing'
    | 'geometry'
    | 'localContext'
    | 'places'
    | 'visualization'
)[];
export type Taddress = {
    latitude: number | null;
    longitude: number | null;
    name: string;
};
