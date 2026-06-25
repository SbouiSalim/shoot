type Image = {
    __typename?: 'File';
    url: string;
    preview: string;
    id: string;
    size: number;
    name: string;
} | null;
type newFile = File & { preview: string; id: string; name: string };
export type FormProps = {
    email: string;
    description: string;
    name: string;
    address: {
        latitude: number;
        longitude: number;
    };
    closing_time: string | Date;
    opening_time: string | Date;
    files: Array<Image | newFile>;
    cover?: string;
    phone: string;
    logo: Image | newFile;
    academy_insurance_price: string;
    academy_monthly_price: string;
    academy_registration_fee: string;
    max_allowed_absences: number;
};
