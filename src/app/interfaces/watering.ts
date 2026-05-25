export interface Watering {
    id?: number;
    plant_id: number;
    date_watered: string;
    amount_ml: number;
    notes: string;
}