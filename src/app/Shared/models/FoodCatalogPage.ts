import { FoodItem } from "./FoodItem";
import { Restaurant } from "./Restaurant";

export interface FoodCatalogPage {
    foodItemList: FoodItem[];
    restaurant?: Restaurant;
}