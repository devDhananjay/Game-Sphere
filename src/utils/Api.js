import { BASE_URL } from '../constants/URLConstants'
import AsyncStorage from '@react-native-async-storage/async-storage';

// get base url according to environment
const getBaseURLAccordingToEnvironment = (env) => {
    switch (env) {
        case 'prod':
            return BASE_URL
        case 'dev':
            return BASE_URL
        case 'stage':
            return BASE_URL
        default:
            return BASE_URL
    }
}

const baseURL = getBaseURLAccordingToEnvironment('dev');

export const fetchApi = async (requestedUrl, methodType, data) => {
    let token = await AsyncStorage.getItem('token')
    token = JSON.parse(token)
    console.log("URL==>>>>", `${baseURL}${requestedUrl}`)
    console.log("DATA==>>>", data)
    console.log("JWTTOKEN==>>>", global.JWTTOKEN)
    console.log("TOKEN==>>>", token)
    const res = await fetch(`${baseURL}${requestedUrl}`, {
        method: methodType == 1 ? 'GET' : 'POST',
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            // 'token': global.JWTTOKEN ? global.JWTTOKEN : '',
            'token': token
        },
        body: data ? JSON.stringify(data) : ''
    })
    // console.log("res", res)
    let resJson = await res.json()
    // console.log("resp", resJson)
    return resJson;
}