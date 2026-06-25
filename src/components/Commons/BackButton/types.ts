import { ButtonProps } from '../Button/button.types';

export interface BackButtonProps extends Omit<ButtonProps, 'onClick'> {
    /**
     * Custom click handler function
     */
    onBack?: () => void;

    /**
     * Navigation path to go to when clicked
     */
    to?: string;

    /**
     * Button text label. If not provided, defaults to "Back" from translations
     */
    label?: string;
}
