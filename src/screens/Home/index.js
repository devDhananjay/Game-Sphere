import React, { useState, useEffect, useCallback, useContext } from 'react';
import { SafeAreaView, ScrollView, Text, View, TouchableOpacity, Image, ImageBackground, FlatList, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment'
import MyStatusBar from './../../components/MyStatusBar';
import CustomButton from './../../components/CustomButton';
import Images from '../../constants/Images';
import { Fonts } from '../../constants/Fonts';
import constantStyle from '../../constants/style';
import Header from '../../components/Header'
import styles from './style';
import { numberConverter } from '../../utils/utility'
import { getBNBBalance, getGSPBalance, getTokenRate } from '../../utils/MetaMaskConnection'
import { fetchApi } from '../../utils/Api';
import { USER_REGISTER, CONVERT_GSP_TO_USD, TRANSACTIONS_LIST } from '../../constants/URLConstants';
import { AuthContext } from '../../context/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BASE_URL2 } from '../../constants/URLConstants';

const Home = ({ navigation }) => {
    const { userInfo, bnbtousd, userToken, usdRate } = useContext(AuthContext);
    const [selectedId, setSelectedId] = useState(null);
    // const [usdRate, setUSDRate] = useState(0)
    const [bNBBalance, setBNBBalance] = useState('')
    const [gspBalance, setGSPBalance] = useState('')
    const [transactionListData, setTransactionListData] = useState([])
    const [usdPrice, setUsdPrice] = useState('')
    const [listLoading, setListLoading] = useState(false);
    const adData = [
        { id: '1' },
        { id: '2' },
        { id: '3' }
    ]

    useFocusEffect(
        useCallback(() => {
            // Do something when the screen is focused
            global.isSelected = true
            console.log("Call useEffect")
            // tokenRateValue()
            //   getMetaBalance()
            // getGSPBalanceRequest()

            //  convertBNBtoUSDRequest()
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

    const getMetaBalance = async () => {
        setBNBBalance(numberConverter(userInfo?.gspBalance))
        // await getBNBBalance(callBack => {
        //     setBNBBalance(numberConverter(callBack))
        //     console.log("getMetaBalance=>>", callBack)
        //     if (global.BNBBalance && global.GSPBalance) {
        //         userRegisterRequest()
        //     }
        // })
    }

    const getGSPBalanceRequest = async () => {
        setGSPBalance(numberConverter(global.GSPBalance))
        await getGSPBalance(global.SelectedChainType, callBack => {
            setGSPBalance(numberConverter(callBack))
            console.log("getGSPBalance=>>>", callBack)
            if (global.BNBBalance && global.GSPBalance) {
                userRegisterRequest()
            }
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

    const convertBNBtoUSDRequest = async () => {

        let usdRateValue = bnbtousd * userInfo?.gspBalance
        setUSDRate(numberConverter(usdRateValue))
        // let resp = await fetchApi(CONVERT_GSP_TO_USD, 1, null)
        // console.log("resp convertBNBtoUSDRequest", resp, resp.price, global.BNBBalance)
        // if (resp && resp.code == 200 && resp.data) {
        //     let usdRateValue = resp.data.price * global.GSPBalance
        //     // setUSDRate(Number(usdRateValue).toFixed(4))
        //     setUSDRate(numberConverter(usdRateValue))
        //     setUsdPrice(resp.data.price)
        // }
    }

    const userRegisterRequest = async () => {
        let data = {
            "walletAddress": global.SelectedAddress,
            "bnbBalance": global.BNBBalance,
            "gspBalance": global.GSPBalance
        }
        let resp = await fetchApi(USER_REGISTER, 2, data)
        console.log("resp userRegisterRequest", resp)
        if (resp && resp.code == 200 && resp.data) {
            global.JWTTOKEN = resp.data.jwtToken
            await AsyncStorage.setItem('token', JSON.stringify(resp.data.jwtToken))
            console.log("global.JWTTOKEN", global.JWTTOKEN)
        }
    }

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
            setListLoading(false)
        }
        catch (error) {
            setListLoading(false);
            console.log(error)
            alert("Network error, Please try again!")
        }
    }

    const renderAdPlacementItem = () => {
        return (
            <ImageBackground resizeMode='stretch' source={Images.SHADOW} style={styles.shadowAdStyle}>
                <View style={[constantStyle.transparentCardStyle, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 25 }]}>
                    <View style={{ width: '67%' }}>
                        <Text style={{ fontSize: 17, color: '#fff', marginBottom: 10, fontFamily: Fonts.MontserratLight }}>Super Cat</Text>
                        <Text style={{ fontSize: 14, color: '#fff', marginBottom: 3, fontFamily: Fonts.MontserratBold }}>Game Sphere</Text>
                        <Text style={{ fontSize: 12, color: '#fff', fontFamily: Fonts.MontserratLight }}>
                            Innovative Cat Game where Gamers can Collect Coins by Running at Different Levels.
                        </Text>
                    </View>
                    <Image source={Images.supercat} style={{ width: 80, height: 65 }} borderRadius={15} resizeMode='contain'/>
                </View>
            </ImageBackground>
        )
    }

    return (
        <SafeAreaView style={styles.container}>
            <MyStatusBar />
            <ImageBackground
                style={{ flex: 1 }}
                source={Images.BG}
            >
                <Header navigation={navigation} />
                <ScrollView showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false} >
                    <ImageBackground resizeMode='stretch' source={Images.SHADOW} style={{ paddingHorizontal: 20, paddingTop: 40, paddingBottom: 20, alignItems: 'center' }}>
                        <View style={[constantStyle.transparentCardStyle, { alignItems: 'center', paddingBottom: 25 }]}>
                            <Text style={styles.textStyle1}>Balance</Text>
                            <Text style={styles.balancePercent} >{`^ 7,23%`}</Text>
                            <Text style={styles.textStyle2}>{`$ ${numberConverter(usdRate)}`}</Text>
                            <Text style={styles.usdPriceTextStyle}>{`1 GSP = ${bnbtousd} USD`}</Text>
                            <View style={{ flexDirection: 'row' }}>
                                <View style={styles.viewCoinStyle}>
                                    <Image source={Images.SMALL_TOKEN} />
                                    <Text style={styles.textStyle3}>{`${numberConverter(userInfo?.gspBalance)} GSP`}</Text>
                                </View>

                                <View style={[styles.viewCoinStyle, { marginStart: 20 }]}>
                                    <Image source={Images.matic} style={{ height: 20, width: 20 }} resizeMode='contain' />
                                    <Text style={styles.textStyle3}>{`${numberConverter(userInfo?.ethBalance)} MATIC`}</Text>
                                </View>
                            </View>
                            <CustomButton title="Buy GSP Token"
                                onPress={() => navigation.navigate('BuyToken')} />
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
                                <View style={{ marginTop: 20 }}>
                                    <ActivityIndicator color={'#fff'} size={'large'} />
                                </View>
                                :
                                <FlatList
                                    data={transactionListData.slice(0, 3)}
                                    initialNumToRender={1}
                                    renderItem={renderItem}
                                    keyExtractor={(item, index) => index.toString()}
                                    extraData={selectedId}
                                    listKey="1.1"
                                    ListEmptyComponent={renderEmptyView}
                                />
                            }
                        </View>
                    </ImageBackground>

                    {
                        renderAdPlacementItem()
                    }

                    {/* <FlatList
                        data={adData}
                        initialNumToRender={1}
                        renderItem={renderAdPlacementItem}
                        keyExtractor={(item, index) => index.toString()}
                        extraData={selectedId}
                        listKey="1.2"
                    // ListEmptyComponent={renderEmptyView}
                    /> */}
                </ScrollView>
            </ImageBackground>
        </SafeAreaView>
    )
}

export default Home