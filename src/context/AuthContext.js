import React, { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { BASE_URL2 } from "../constants/URLConstants";
import { numberConverter } from "../utils/utility";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [userToken, setUserToken] = useState(null);
    const [userInfo, setUserInfo] = useState(null);
    const [bnbtousd, setbnbtoUsd] = useState(null);
    const [usdRate, setUSDRate] = useState(null);
    const [errors, setErrors] = useState({});

    const handleError = (errorMsg, input) => {
        setErrors(prevState => ({ ...prevState, [input]: errorMsg }));
    };

    const validate = (email, password, navigation) => {
        let flag = true;
        const email_format = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;
        if (!email) {
            handleError('Please enter email address', 'email');
            flag = false;
        } else if (!email.match(email_format)) {
            handleError('Please enter valid email address', 'email');
            flag = false;
        }

        if (!password) {
            handleError('Please enter password', 'password');
            flag = false;
        }

        if (flag) {
            login(email, password, navigation)
        }
    }

    const login = async (email, password) => {
        try {
            setIsLoading(true);
            const response = await fetch(BASE_URL2 + 'userLogin', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    "email": email,
                    "password": password
                })
            })
            const json = await response.json();
            if (json.code === 200) {
                getUserData(json.data.jwtToken)
                // getBNBtoUSDRequest(json.data.jwtToken)
            } else if (json.code === 500) {
                alert(json.message)
            }
            setIsLoading(false);
        }
        catch (error) {
            alert("Network error, Please try again!")
            console.log(error)
            setIsLoading(false)
        }
    }

    const getUserData = async (userToken) => {
        try {
            const response = await fetch(BASE_URL2 + 'userDetail', {
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'token': userToken
                }
            })
            const json = await response.json();
            console.log(json, 'get user data')
            if (json.code === 200) {
                setUserToken(userToken);
                setUserInfo(json.data)
                AsyncStorage.setItem('userInfo', JSON.stringify(json.data));
                AsyncStorage.setItem('userToken', JSON.stringify(userToken));
                getBNBtoUSDRequest(userToken, json.data.gspBalance)
            } else {
                alert('Something went wrong, Please try again!')
            }
        }
        catch (error) {
            console.log(error)
            alert("Network error, Please try again!")
        }
    }

    const getBNBtoUSDRequest = async (userToken, balance) => {

        try {
            const response = await fetch(BASE_URL2 + 'getGspUsdPrice', {
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'token': userToken
                }
            })
            const json = await response.json();
            if (json.code === 200) {
                AsyncStorage.setItem('bnbusd', JSON.stringify(json.data.price));
                setbnbtoUsd(json.data.price);
                let usdRateValue = json.data.price * balance
                setUSDRate(numberConverter(usdRateValue))
            }
        }
        catch (error) {
            console.log(error)
        }
    }

    const isLoggedIn = async () => {
        setIsLoading(true);
        try {
            let userToken = await AsyncStorage.getItem('userToken');
            let userInfo = await AsyncStorage.getItem('userInfo');
            let bnbusd = await AsyncStorage.getItem('bnbusd');
            userToken = JSON.parse(userToken);
            userInfo = JSON.parse(userInfo);
            bnbusd = JSON.parse(bnbusd);
            if (userToken) {
                setUserToken(userToken);
            }
            if (userInfo) {
                setUserInfo(userInfo)
            }
            if (bnbusd) {
                setbnbtoUsd(bnbusd)
                setUSDRate(bnbusd * userInfo?.gspBalance)
            }
            setIsLoading(false);
        } catch (e) {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        isLoggedIn()
    }, []);

    const logout = async () => {
        setUserInfo(null)
        setUserToken(null)
        await AsyncStorage.clear()
    }

    return (
        <AuthContext.Provider value={{
            userToken,
            userInfo,
            bnbtousd,
            validate,
            isLoading,
            logout,
            getUserData, usdRate,
            handleError,
            errors
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;