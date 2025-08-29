import { useState } from "react";
import OrderContext from "./OrderContext";
import Menu from "./Menu";
import OrderSummary from "./OrderSummary";


export default function App() {
  const [orders, setOrders] = useState([])

  return (
    <>
      <OrderContext.Provider value={{ orders, setOrders }}>
        <Menu />
        <OrderSummary />
      </OrderContext.Provider>
    </>
  )
}