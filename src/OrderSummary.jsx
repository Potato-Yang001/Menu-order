import { useContext } from "react";
import OrderContext from "./OrderContext";

export default function OrderSummary() {
    const { orders } = useContext(OrderContext)

    return (
        <>
            <div>
                <h2>Your Orders:</h2>
                <ul>
                    {orders.length === 0 ? (<p>no items yet</p>) : (
                        <ol>
                            {orders.map((dish, index) => (
                                <li key={index}>{dish}</li>
                            ))}
                        </ol>
                    )}
                </ul>
            </div>
        </>
    )
}