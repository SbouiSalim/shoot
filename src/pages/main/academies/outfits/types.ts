export interface OutfitFormProps {
    name: string;
    description?: string;
    price: string;
    sizes: OutfitSize[];
    image?: string;
}

export interface OutfitSize {
    size: string;
    quantity: number;
}

export interface SellOutfitFormProps {
    academy_participant_id: string;
    size: string;
    amount_to_pay: string;
    payment_status: 'PAID' | 'PENDING' | 'IGNORED';
    to_pay_before: string;
}

export type OutfitItemProps = {
    academy_outfit_id: string;
    name: string;
    description?: string;
    price: number;
    sizes?: {
        data: Array<{
            size: string;
            quantity: number;
            available_quantity: number;
            academy_outfit_variant_id?: string;
        }>;
    };
    image?: {
        url: string;
    };
    created_at: string;
    updated_at: string;
} | null;
