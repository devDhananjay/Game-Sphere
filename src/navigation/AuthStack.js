import React from 'react';
import { Platform } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack'
import Login from '../screens/Login';
import Signin from '../screens/Login/Signin';
import Signup from '../screens/Signup';
import SuccessSignup from '../screens/Signup/SuccessSignup';
import NFTMarketplace from '../screens/NFTMarketplace';

const Stack = createStackNavigator()

const AuthStack = () => {
    return (
        <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false, animationEnabled: Platform.OS === 'android' ? false : true }}>
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Signin" component={Signin} />
            <Stack.Screen name="Signup" component={Signup} />
            <Stack.Screen name="SuccessSignup" component={SuccessSignup} />
            <Stack.Screen name="NFTMarketplace" component={NFTMarketplace} />
        </Stack.Navigator>
    );
};

export default AuthStack;