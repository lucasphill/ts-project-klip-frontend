export type customListModel = {
    id?: number;
    title: string;

    /**
     * free-form JSON that describes options / configuration for this custom list
     * Example: { itens: [{ id: 10, label: 'Alta', color: 'red' }] }
     */
    options_json: Record<string, unknown>;
    created_at?: string;
}