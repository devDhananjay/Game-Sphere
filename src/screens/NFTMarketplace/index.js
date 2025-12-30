import React, { useEffect, useState, useCallback, useContext } from 'react';
import { SafeAreaView, ScrollView, Text, View, Image, ImageBackground, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';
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
import CustomCard from '../../components/CustomCard';
import CustomLineGraph from '../../components/CustomLineGraph';
import { AuthContext } from '../../context/AuthContext';

const TOUCHABLETEXT = [
    { id: '1', content: 'On GSP', active: true },
    { id: '2', content: 'Accessory', active: false },
    { id: '3', content: 'Game', active: false },
    { id: '4', content: 'Item', active: false }
]

const TOUCHABLETEXT2 = [
    { id: '1', content: 'Sphere', active: true },
    { id: '2', content: 'Accessory', active: false },
    { id: '3', content: 'Games', active: false },
    { id: '4', content: 'Item', active: false }
]

const CARD = [
    { id: '1', name: 'GameSphere #12', desc: 'Dark Render in the pink', points: 0.5, likes: '3.2k' },
    { id: '2', name: 'GameSphere #34', desc: 'Dark Render in the pink', points: 0.5, likes: '3.3k' },
    { id: '3', name: 'GameSphere #56', desc: 'Dark Render in the pink', points: 0.5, likes: '3.2k' },
]

const BuyToken = ({ navigation }) => {
    const { userToken } = useContext(AuthContext);
    const [selectedId, setSelectedId] = useState(null);
    const [fromText, setFromText] = useState('')
    const [toText, setToText] = useState('')
    const [errorMessage, setErrorMessage] = useState('')
    const [transactionListData, setTransactionListData] = useState([])

    useFocusEffect(
        useCallback(() => {
            // Do something when the screen is focused
            transactionListRequest()
            return () => {
                // Do something when the screen is unfocused
                // Useful for cleanup functions
            };
        }, [])
    );

    const renderItem = ({ item }) => {
        return (
            <View style={styles.itemContainerStyle}>
                <Text style={styles.itemStatusTextStyle}>{item.status == 'success' ? 'Confirmed' : 'Pending'}</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 5, marginBottom: 5 }}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.itemTextStyle}>{`Tx Id. ${item._id}`}</Text>
                        <Text style={styles.itemTextStyle}>{`${moment(item.createdAt).format('MMM DD YYYY [at] hh:mm a')}`}</Text>
                    </View>

                    <Text style={styles.itemCenterTextStyle}>{`${numberConverter(item.bnbValue)} BNB`}</Text>
                </View>
                <Text style={styles.itemCenterTextStyle}>{`Buy GSP Token`}</Text>
            </View>
        );
    };

    const renderEmptyView = () => (
        <View style={styles.noRecordFoundContainer}>
            <Image source={Images.NOT_FOUND} />
            <Text style={styles.noRecordFound}>{`Data not found`}</Text>
        </View>
    );

    useEffect(() => {

    }, [])

    const handleBNBInputChange = (newValue) => {
        let value = newValue.replace(/[^0-9.]/g, '').match(/^\d*\.?\d{0,4}/)[0];
        setFromText(value)
        let bnb = parseFloat(value / global.TokenRate, 18);
        if (value == '') {
            setToText('')
            setErrorMessage('')
            return
        }
        if (value > global.BNBBalance) {
            setErrorMessage("You have insufficient balance")
        } else {
            setToText(bnb)
            setErrorMessage('')
        }
    }

    const handleGSPInputChange = (newValue) => {
        let value = newValue.replace(/[^0-9.]/g, '').match(/^\d*\.?\d{0,4}/)[0];
        setToText(value)
        let gsp = value * global.TokenRate;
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
        if (gsp > global.BNBBalance) {
            setErrorMessage("You have insufficient balance")
        } else {
            setFromText(gsp)
            setErrorMessage('')
        }
    }

    const buyGSPTokenClick = () => {
        console.log("ASDF", errorMessage == '', fromText > 0)
        if (errorMessage == '' && fromText > 0) {
            const options = {
                value: ethers.utils.parseEther(fromText.toString()),
            };
            buyGSPToken(global.SelectedChainType, options, callBack => {
                console.log("buyGSPTokenClick", callBack)
                if (callBack.code == 4001) {
                    alert("Declined by user")
                } else if (callBack.hash) {
                    createTransactionRequest(callBack)
                } else {
                    alert("Somthing went wrong!")
                }
            })
            showAlertDialog()
            // const token = await tokenContract.buyTokens(options);
        }
    }

    const showAlertDialog = () => {
        Alert.alert(
            'GameSphere',
            'Please check your MetaMask app and wait 10-15 seconds for confirmation popup.',
            [
                {
                    text: 'OK',
                    onPress: () => console.log('OK')
                }
            ]
        );
    }

    const createTransactionRequest = async (res) => {
        let data = {
            "hash": res.hash,//"0xb163167ce55696d41e64100778ad609c1ad0b104f570677e2e10c326d09b90cc",
            "bnbValue": ethers.utils.formatEther(res.value),//0.1,
            "from": global.SelectedAddress,//res.from,//"0xd3ca48e9f1ad2f24853a9638734013cce9a23780",
            "to": res.to,//"0x4517cf516f07e97574de4bd9315d4df0caacba39",
            "gspValue": ethers.utils.formatEther(res.gasPrice),//0.6,
            "status": "success"
        }
        let resp = await fetchApi(TRANSACTIONS_CREATE, 2, data)
        console.log("resp NFTMARKETPLACE", resp)
    }

    const transactionListRequest = async () => {
        let appendedUrl = `${TRANSACTIONS_LIST}?from=${global.SelectedAddress}&pageNumber=1`
        let resp = await fetchApi(appendedUrl, 1, null)
        console.log("resp NFTMARKETPLACE 1", resp)
        if (resp && resp.code == 200 && resp.data) {
            setTransactionListData(resp.data[0].data)
        }
    }

    return (
        <SafeAreaView style={styles.container}>
            <MyStatusBar />
            <ImageBackground
                style={{ flex: 1 }}
                source={Images.BG}
            >
                {userToken == null || userToken == '' ?
                    <View style={styles.headerContainer}>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Image source={Images.LOGO} />
                        </TouchableOpacity>
                    </View>
                    :
                    <Header navigation={navigation} />
                }
                <ScrollView>
                    <ImageBackground resizeMode='stretch' source={Images.SHADOW} style={styles.bagroundStyle}>
                        <Text style={styles.titleTextStyle}>MARKETPLACE</Text>
                        <View style={[styles.cardStyle]}>
                            <View>
                                <Text style={styles.recentTransTextStyle}>Overall Stats</Text>
                            </View>
                            <CustomLineGraph
                                lineColor={'#1C05B3'}
                                title={'TOTAL SALES'}
                                val={'4829'}
                                img={Images.GSP_COIN}
                            />
                            <CustomLineGraph
                                lineColor={'#21D375'}
                                title={'TOTAL VOLUME'}
                                val={'52.12'}
                                img={Images.GSP_COIN}
                            />
                            <CustomLineGraph
                                lineColor={'#dc6601'}
                                title={`TOTAL NFT'S SOLD ON GAMESPHERE`}
                                val={'4520'}
                                img={Images.GSP_COIN}
                            />
                        </View>
                        <CustomCard
                            title={`Recent Listings`}
                            TOUCHABLETEXT={TOUCHABLETEXT}
                            CARD={CARD}
                        />
                        <CustomCard
                            title={`My NFT's`}
                            TOUCHABLETEXT={TOUCHABLETEXT2}
                            CARD={CARD}
                        />
                        {/* <View style={[constantStyle.transparentCardStyle, { alignItems: 'center' }]}>
                            <Text style={styles.gspAmountStyle}>{`${numberConverter(global.GSPBalance)} GSP`}</Text>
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
                                    <Image source={Images.BNB_COIN} />
                                    <Text style={styles.textInputRightTextStyle}>BNB</Text>
                                </View>
                            </View>
                            <Text style={styles.errorMessageStyle}>{errorMessage ? errorMessage : ' '}</Text>
                            <View style={{ width: "100%", }}>
                                <CustomButton title={"Buy GSP Token"} onPress={() => buyGSPTokenClick()} style={{ marginTop: 10 }} />
                            </View>
                        </View> */}
                    </ImageBackground>

                    {/* <ImageBackground resizeMode='stretch' source={Images.SHADOW} style={{ paddingHorizontal: 20, paddingVertical: 20 }}>
                        <View style={constantStyle.transparentCardStyle}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                <Text style={styles.recentTransTextStyle}>{`Recent Transactions`}</Text>
                                <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}
                                    onPress={() => navigation.navigate('Transactions')}>
                                    <Text style={styles.seeAllTextStyle}>{"see all"}</Text>
                                    <Image source={Images.GREEN_ARROW} />
                                </TouchableOpacity>
                            </View>

                            <FlatList
                                data={transactionListData.slice(0, 3)}
                                renderItem={renderItem}
                                keyExtractor={(item, index) => index.toString()}
                                extraData={selectedId}
                                listKey="1.1"
                                ListEmptyComponent={renderEmptyView}
                            />
                        </View>
                    </ImageBackground> */}
                </ScrollView>
            </ImageBackground>
        </SafeAreaView>
    )
}

export default BuyToken