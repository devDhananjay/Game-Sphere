import React, { useContext, useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';

import AuthStack from './AuthStack';
import BottomTabs from './BottomTab';

import { AuthContext } from '../context/AuthContext';

const MainNav = () => {
    const { userToken } = useContext(AuthContext);

    return (
        <NavigationContainer>
            {userToken == null || userToken == '' ? <AuthStack /> : <BottomTabs /> }
        </NavigationContainer>
    );
}

export default MainNav;