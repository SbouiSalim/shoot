import { TurfType } from '../my-stadiums/create/types';

export interface FormProps {
    name: string;
    description: string;
    players_capacity: string;
    price: string;
    length: string;
    width: string;
    type: TurfType;
}

export interface EditFormProps {
    turf_id: string;
    name: string;
    description: string;
    players_capacity: string;
    price: string;
    length: string;
    width: string;
    type: TurfType;
}
