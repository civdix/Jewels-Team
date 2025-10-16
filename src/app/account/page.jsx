import AccountPage from '@/components/account/account';
import CustomNavbar from '@/components/layout/bars/navbar/custom/custom-navbar';
import React from 'react'

function Account() {
    return (
        <>
        <CustomNavbar customText={"Account"}/>
        <AccountPage/>
        </>
    )
}

export default Account;
