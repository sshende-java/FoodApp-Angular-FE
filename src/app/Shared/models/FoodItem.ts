export interface FoodItem{
    id: number;
    itemName?: string;
    itemDescription?: string;
    isvegetarian?: boolean;
    price: number;
    restaurantId?: number;
    quantity: number;
}