import OrdersPage from '@/components/account/orders/orders'
import CustomNavbar from '@/components/layout/bars/navbar/custom/custom-navbar'
import React from 'react'

function Orders() {
    return (
        <>
        <CustomNavbar customText={'Orders'}/>
        <OrdersPage/>
        </>
    )
}

export default Orders
