export const Routes = {
    BLUEPRINT_ENDPOINT: (tenantId: string, actionBlueprintId: string) =>
        `/api/v1/${tenantId}/actions/blueprints/${actionBlueprintId}/graph`
}