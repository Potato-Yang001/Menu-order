import { useContext } from "react";
import OrderContext from "./OrderContext";

export default function Menu() {
    const dish = ["Burger", "Pizza", "Salad"]
    const { orders, setOrders } = useContext(OrderContext)

    const addToOrder = (dish) => {
        setOrders([...orders, dish])
    }

    const deleteLastOrder = () => {
        setOrders(orders.slice(0, -1))
    }

    const deleteAllOrder = () => {
        setOrders([])
    }

    return (
        <>
            <div style={{ marginBottom: '10px' }}>
                {dish.map((dish, index) => (
                    <button key={index} onClick={() => addToOrder(dish)}>{dish}</button>))}
            </div>
            <button onClick={deleteLastOrder}>Delete Last Item</button>
            <button onClick={deleteAllOrder}>Delete All</button>
        </>
    )
}
