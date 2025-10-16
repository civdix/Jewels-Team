import React from 'react'
import ProfilePage from '@/components/account/profile/profile';
import CustomNavbar from '@/components/layout/bars/navbar/custom/custom-navbar';

function Profile() {
    return (
        <>
        <CustomNavbar customText={'Profile'}/>
        <ProfilePage/>
        </>
    )
}

export default Profile
