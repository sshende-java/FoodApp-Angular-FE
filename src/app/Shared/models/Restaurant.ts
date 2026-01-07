export interface Restaurant {
    id: number;     //?: means optional field. here id is mandatory.
    name?: string;      //optional field. if no value is provided, it can be undefined
    address?: string;
    city?: string;
    restaurantDescription?: string;
}