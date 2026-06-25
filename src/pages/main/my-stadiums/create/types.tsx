export type FormProps = {
    email: string;
    description: string;
    name: string;
    academy_monthly_price: string;
    academy_insurance_price: string;
    academy_registration_fee: string;
    address: {
        latitude: number;
        longitude: number;
        custom_value: string;
    };
    closing_time: string | Date;
    opening_time: string | Date;
    files: Array<Image | newFile>;
    cover: string | null | '';
    phone: string;
    turf_details: {
        name: string;
        description: string;
        players_capacity: string;
        price: string;
        length: string;
        width: string;
        type: TurfType;
    };
    profile_image: File | '' | null;
};
type Image = {
    __typename?: 'File';
    url: string;
    preview: string;
    id: string;
    size: number;
    name: string;
} | null;
type newFile = File & { preview: string; id: string; name: string };
// Turf Type Enum for stadium/field types
export enum TurfType {
    SOCCER = 'SOCCER',
    TENNIS = 'TENNIS',
    BASKET = 'BASKET',
    VOLLEY = 'VOLLEY',
    PADEL = 'PADEL',
}

// Turf type option interface for form selects
export interface TurfTypeOption {
    value: TurfType;
    label: string;
}
