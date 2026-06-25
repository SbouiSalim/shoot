export type PermissionProps = Array<{
    stadium_permission_id: string;
    name: string;
    description: string;
    isChecked: boolean;
}>;
export type FormProps = {
    name: string;
    description?: string;
    permissions_ids: PermissionProps;

    search: string;
};
