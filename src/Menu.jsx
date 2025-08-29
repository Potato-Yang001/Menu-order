import { useContext } from "react";
import OrderContext from "./OrderContext";

export default function Menu() {
    const dish = ["Burger", "Pizza", "Salad"]
    const { orders, setOrders } = useContext(OrderContext)

    const addToOrder = (dish) => {
        setOrders([...orders, dish])
    }

    return (
        <>
            {dish.map((dish, index) => (
                <button key={index} onClick={() => addToOrder(dish)}>{dish}</button>))}
        </>
    )
}
