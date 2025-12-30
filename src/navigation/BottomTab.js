import React from 'react';
import { Image } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Images from '../constants/Images';

import HomeScreen from '../screens/Home';
import BuyToken from '../screens/BuyToken';
import Transactions from '../screens/Transactions';
import GameScreen from '../screens/Game';
import NFTMarketplace from '../screens/NFTMarketplace';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const HomeTabStack = () => {
    return (
        <Stack.Navigator screenOptions={{
            headerStyle: { backgroundColor: 'white', },
            headerTitleStyle: { color: 'black' },
            headerTintColor: 'black',
            headerBackTitleVisible: false,
            headerTitleAlign: 'center',
            headerShown: false
            // ...defaultStackOptions, 
        }}
        >
            <Stack.Screen name="HomeScreen" component={HomeScreen} options={{ headerTitle: 'Home' }} />
            <Stack.Screen name="BuyToken" component={BuyToken} options={{ headerTitle: 'BuyToken' }} />
        </Stack.Navigator>
    )
}

const BottomTabs = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarStyle: {
                    backgroundColor: '#000',
                    height: 65,
                    borderTopWidth: 0,
                    paddingBottom: 5
                },
                tabBarLabelStyle: {
                    fontSize: 10,
                },
                tabBarItemStyle: {

                }
            }}
            initialRouteName="HomeTabStack">
            <Tab.Screen
                name="HomeTabStack"
                component={HomeTabStack}
                options={{
                    title: 'Balance',
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                        <Image source={Images.MONEY_WITHDRAWAL} />
                    ),
                }}
            />
            <Tab.Screen
                name="NFTMarketplace"
                component={NFTMarketplace}
                options={{
                    title: 'Marketplace',
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                        <Image source={Images.CART} />
                    ),
                }}
            />
            <Tab.Screen
                name="Transactions"
                component={Transactions}
                options={{
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                        <Image source={Images.TRANS} />
                    ),
                }}
            />
            <Tab.Screen
                name="Games"
                component={GameScreen}
                options={{
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => (
                        <Image source={Images.game_tab} style={{height: 30, width: 100}} resizeMode='contain' />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}

export default BottomTabs;