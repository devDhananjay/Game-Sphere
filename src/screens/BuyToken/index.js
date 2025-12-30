import React, { useEffect, useState, useCallback, useContext } from 'react';
import { SafeAreaView, ScrollView, Text, View, Image, ImageBackground, FlatList, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment'
import MyStatusBar from './../../components/MyStatusBar';
import CustomButton from './../../components/CustomButton';
import Images from '../../constants/Images';
import constantStyle from '../../constants/style';
import Header from '../../components/Header'
import styles from './style';
import { numberConverter } from '../../utils/utility';
import { getTokenRate, buyGSPToken } from '../../utils/MetaMaskConnection'
import { ethers } from 'ethers';
import { fetchApi } from '../../utils/Api';
import { TRANSACTIONS_CREATE, TRANSACTIONS_LIST } from '../../constants/URLConstants';
import { AuthContext } from '../../context/AuthContext';
import { BASE_URL2 } from '../../constants/URLConstants';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BuyToken = ({ navigation }) => {
    const { userInfo, userToken, getUserData } = useContext(AuthContext);
    const [selectedId, setSelectedId] = useState(null);
    const [fromText, setFromText] = useState('')
    const [toText, setToText] = useState('')
    const [errorMessage, setErrorMessage] = useState('')
    const [transactionListData, setTransactionListData] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [listLoading, setListLoading] = useState(false);

    useFocusEffect(
        useCallback(() => {
            // Do something when the screen is focused
            // tokenRateValue()
            transactionListRequest()
            return () => {
                // Do something when the screen is unfocused
                // Useful for cleanup functions
            };
        }, [])
    );

    const tokenRateValue = async () => {
        await getTokenRate(global.SelectedChainType, callBack => {
            console.log("tokenRateValue", callBack)
        })
    }

    const renderItem = ({ item }) => {
        return (
            <View style={styles.itemContainerStyle}>
                <Text style={styles.itemStatusTextStyle}>{item.status == 'success' ? 'Confirmed' : 'Pending'}</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 5, marginBottom: 5 }}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.itemTextStyle}>{`Tx Id. ${item._id}`}</Text>
                        <Text style={styles.itemTextStyle}>{`${moment(item.createdAt).format('MMM DD YYYY [at] hh:mm a')}`}</Text>
                    </View>

                    <Text style={styles.itemCenterTextStyle}>{`${numberConverter(item.bnbValue)} MATIC`}</Text>
                </View>
            </View>
        );
    };

    const renderEmptyView = () => (
        <View style={styles.noRecordFoundContainer}>
            <Image source={Images.NOT_FOUND} />
            <Text style={styles.noRecordFound}>{`Data not found`}</Text>
        </View>
    );

    const tokenRateData = () => {
        console.log("Token Rate=>>", global.TokenRate)
        if (global.TokenRate == undefined || global.TokenRate == "") {
            tokenRateValue()
        }
    }

    const handleBNBInputChange = (newValue) => {
        // tokenRateData()
        let value = newValue.replace(/[^0-9.]/g, '').match(/^\d*\.?\d{0,4}/)[0];
        setFromText(value)
        let tokenRateValue = global.TokenRate
        if (tokenRateValue == undefined || global.TokenRate == "") {
            tokenRateValue = 0.0033333333333333335
        }
        let bnb = parseFloat(value / tokenRateValue, 18);
        if (value == '') {
            setToText('')
            setErrorMessage('')
            return
        }
        if (value > userInfo?.ethBalance) {
            setErrorMessage("You have insufficient balance")
        } else {
            setToText(bnb)
            setErrorMessage('')
        }
    }

    const handleGSPInputChange = (newValue) => {
        //   tokenRateData()
        let value = newValue.replace(/[^0-9.]/g, '').match(/^\d*\.?\d{0,4}/)[0];
        setToText(value)
        let tokenRateValue = global.TokenRate
        if (tokenRateValue == undefined || global.TokenRate == "") {
            tokenRateValue = 0.0033333333333333335
        }
        let gsp = value * tokenRateValue;
        console.log("sd", value)
        if (value == '') {
            setFromText('')
            setErrorMessage('')
            return
        }
        if (value < 2) {
            setErrorMessage("GSP amount should be greater than 1")
            return
        }
        if (gsp > userInfo?.ethBalance) {
            setErrorMessage("You have insufficient balance")
        } else {
            setFromText(gsp)
            setErrorMessage('')
        }
    }

    const buyGSPTokenClick = async () => {
        try {
            setIsLoading(true);
            const response = await fetch(BASE_URL2 + 'transactionCreate', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'token': userToken
                },
                body: JSON.stringify({
                    "bnbValue": fromText,
                    "gspValue": toText
                })
            })
            const json = await response.json();
            console.log(json)
            if (json.code === 200) {
                getUserData(userToken)
                navigation.navigate('HomeScreen');
            }
            setIsLoading(false);
        }
        catch (error) {
            alert("Network error! Please try again later")
            console.log(error)
            setIsLoading(false)
        }
    }


    // const buyGSPTokenClick = () => {
    //     console.log("ASDF", errorMessage == '', fromText > 0)
    //     if (errorMessage == '' && fromText > 0) {
    //         const options = {
    //             value: ethers.utils.parseEther(fromText.toString()),
    //         };
    //         buyGSPToken(global.SelectedChainType, options, callBack => {
    //             console.log("buyGSPTokenClick", callBack)
    //             if (callBack.code == 4001) {
    //                 alert("Declined by user")
    //             } else if (callBack.hash) {
    //                 createTransactionRequest(callBack)
    //             } else {
    //                 alert("Somthing went wrong!")
    //             }
    //         })
    //        // showAlertDialog()
    //         // const token = await tokenContract.buyTokens(options);
    //     }
    // }

    // const showAlertDialog = () => {
    //     Alert.alert(
    //         'GameSphere',
    //         'Please check your MetaMask app and wait 10-15 seconds for confirmation popup.',
    //         [
    //             {
    //                 text: 'OK',
    //                 onPress: () => console.log('OK')
    //             }
    //         ]
    //     );
    // }

    // const createTransactionRequest = async (res) => {
    //     let data = {
    //         "hash": res.hash,//"0xb163167ce55696d41e64100778ad609c1ad0b104f570677e2e10c326d09b90cc",
    //         "bnbValue": ethers.utils.formatEther(res.value),//0.1,
    //         "from": global.SelectedAddress,//res.from,//"0xd3ca48e9f1ad2f24853a9638734013cce9a23780",
    //         "to": res.to,//"0x4517cf516f07e97574de4bd9315d4df0caacba39",
    //         "gspValue": ethers.utils.formatEther(res.gasPrice),//0.6,
    //         "status": "success"
    //     }
    //     let resp = await fetchApi(TRANSACTIONS_CREATE, 2, data)
    //     console.log("resp createTransactionRequest", resp)
    // }

    const transactionListRequest = async () => {
        setListLoading(true)
            try {
                const response = await fetch(BASE_URL2 + `transactionList?pageNumber=1`, {
                    method: 'GET',
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        'token': userToken
                    }
                })
                const json = await response.json();
                console.log(json)
                if (json.code === 200) {
                    setTransactionListData(json.data[0].data)
                } else {
                    alert('Something went wrong, Please try again!')
                }
                setListLoading(false);
            }
            catch (error) {
                setListLoading(false)
                console.log(error)
                alert("Network error, Please try again!")
            }
    }

    return (
        <SafeAreaView style={styles.container}>
            <MyStatusBar />
            <ImageBackground
                style={{ flex: 1 }}
                source={Images.BG}
            >
                <Header navigation={navigation} />
                <ScrollView>
                    <ImageBackground resizeMode='stretch' source={Images.SHADOW} style={styles.bagroundStyle}>
                        <Text style={styles.titleTextStyle}>Buy GSP Token</Text>
                        <View style={[constantStyle.transparentCardStyle, { alignItems: 'center' }]}>
                            <Text style={styles.gspAmountStyle}>{`${numberConverter(userInfo?.gspBalance)} GSP`}</Text>
                            <View style={[styles.textInputContainerStyle, { marginBottom: 15 }]}>
                                <TextInput
                                    style={styles.textInputStyle}
                                    placeholderTextColor={"grey"}
                                    onChangeText={(value) => handleGSPInputChange(value)}
                                    value={toText.toString()}
                                    placeholder="0.00"
                                    keyboardType='decimal-pad'
                                />
                                <View style={styles.textInputIconTextContainerStyle}>
                                    <Image source={Images.GSP_COIN} />
                                    <Text style={styles.textInputRightTextStyle}>GSP</Text>
                                </View>

                            </View>
                            <Image source={Images.CONVERT} />
                            <View style={[styles.textInputContainerStyle, { marginTop: 15 }]}>
                                <TextInput
                                    style={styles.textInputStyle}
                                    placeholderTextColor={"grey"}
                                    onChangeText={(value) => handleBNBInputChange(value)}
                                    value={fromText.toString()}
                                    placeholder="0.00"
                                    keyboardType='decimal-pad'
                                />
                                <View style={styles.textInputIconTextContainerStyle}>
                                    <Image source={Images.matic} style={{height: 20, width: 20}} resizeMode='contain'/>
                                    <Text style={styles.textInputRightTextStyle}>MATIC</Text>
                                </View>
                            </View>
                            <Text style={styles.errorMessageStyle}>{errorMessage ? errorMessage : ' '}</Text>
                            <View style={{ width: "100%", }}>
                                <CustomButton 
                                title={isLoading ? <ActivityIndicator size={"small"} color={"#fff"}/> : "Buy GSP Token"} 
                                onPress={() => buyGSPTokenClick()} style={{ marginTop: 10 }} />
                            </View>
                        </View>
                    </ImageBackground>

                    <ImageBackground resizeMode='stretch' source={Images.SHADOW} style={{ paddingHorizontal: 20, paddingVertical: 20 }}>
                        <View style={constantStyle.transparentCardStyle}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                <Text style={styles.recentTransTextStyle}>{`Recent Transactions`}</Text>
                                <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}
                                    onPress={() => navigation.navigate('Transactions')}>
                                    <Text style={styles.seeAllTextStyle}>{"see all"}</Text>
                                    <Image source={Images.GREEN_ARROW} />
                                </TouchableOpacity>
                            </View>
                            {listLoading ?
                               <View style={{marginTop: 20}}> 
                                <ActivityIndicator color={'#fff'} size={'large'}/>
                               </View>
                                :
                            <FlatList
                                data={transactionListData.slice(0, 3)}
                                renderItem={renderItem}
                                keyExtractor={(item, index) => index.toString()}
                                extraData={selectedId}
                                listKey="1.1"
                                ListEmptyComponent={renderEmptyView}
                            />}
                        </View>
                    </ImageBackground>
                </ScrollView>
            </ImageBackground>
        </SafeAreaView>
    )
}

export default BuyToken