import React, { useState, useEffect, useContext, useRef } from 'react';
import { SafeAreaView, Text, View, Image, ImageBackground, FlatList, TouchableOpacity, Modal, TextInput, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment'
import MyStatusBar from './../../components/MyStatusBar';
import Images from '../../constants/Images';
import constantStyle from '../../constants/style';
import Header from '../../components/Header'
import styles from './style';
import { numberConverter } from '../../utils/utility';
import CustomRangeDatePicker from '../../components/CustomRangeDatePicker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from '../../context/AuthContext';
import { BASE_URL2 } from '../../constants/URLConstants';
import DatePicker from 'react-native-date-picker'
import { Fonts } from '../../constants/Fonts';

const Transactions = ({ navigation }) => {

    const { userToken } = useContext(AuthContext)

    const resetData = useRef(false);

    const [pageNumber, setPageNumber] = useState(0)
    const [filtered, setFiltered] = useState([]);
    const [transactionListData, setTransactionListData] = useState([])
    const [searchValue, setSearchValue] = useState("");

    const [open, setOpen] = useState(false)
    const [close, setClose] = useState(false);
    const [selectedStartDate, setSelectStartDate] = useState(new Date())
    const [selectedEndDate, setSelectEndDate] = useState(new Date())

    const [isDateRangeShowing, setDateRangeShowing] = useState(false)
    const [isFilterShowing, setFilterShowing] = useState(false)
    const [isLoading, setIsLoading] = useState(true);

    const [active, setActive] = useState(false);

    const [filflag, setFilFlag] = useState(false);

    console.log(pageNumber)

    const transactionListRequest = async (type) => {
        let startDate = moment(selectedStartDate).format('YYYY-MM-DD');
        let endDate = moment(selectedEndDate).format('YYYY-MM-DD');
        let key;
        if (active) {
            key = `transactionList?pageNumber=${pageNumber}&search=&fromDate=${startDate}&toDate=${endDate}`;
        } else {
            key = `transactionList?pageNumber=${pageNumber}`;
        }
        console.log(key, 'key')
        let pageToReq = pageNumber;
        if (resetData.current) {
            pageToReq = 0;
        }
        try {
            const response = await fetch(BASE_URL2 + key, {
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'token': userToken
                }
            })
            const json = await response.json();
            console.log(json.data[0].data, 'jsonn----------------')
            if (json.code === 200) {
                if (!type) {
                    // setTransactionListData(json.data[0].data);
                    //      setFiltered(json.data[0].data)
                    if (json.data[0].data?.length == 0) {
                        setIsLoading(false)
                    }
                    if (resetData.current) {
                        setTransactionListData(json.data[0].data);
                        setFiltered(json.data[0].data)
                    } else {
                        setTransactionListData([...transactionListData, ...json.data[0].data]);
                        setFiltered([...transactionListData, ...json.data[0].data]);
                    }
                } else {
                    setTransactionListData(json.data[0].data);
                    setFiltered(json.data[0].data)
                }
                setFilFlag(false)
            }
            setIsLoading(false)
        }
        catch (error) {
            setIsLoading(false)
            console.log(error)
            alert("Network error, Please try again!")
        }
    }

    console.log(transactionListData)

    useFocusEffect(
        React.useCallback(() => {
            transactionListRequest()
        }, [])
    );

    const renderSearch = () => {
        const update = filtered.filter((element, index) => {
            if (element._id.toLowerCase().includes(searchValue.toLowerCase())) {
                return element
            }
        })
        setTransactionListData([...update])
    }

    useEffect(() => {
        transactionListRequest()
    }, [pageNumber]);

    useEffect(() => {
        renderSearch()
    }, [searchValue]);

    const loadMoreData = () => {
        console.log(pageNumber, 'pagenumber----------')
        if (searchValue) {
            setIsLoading(false)
        } else {
            if (resetData.current) {
                return;
            }
            setPageNumber(pageNumber + 1);
        }
    }

    const handleInputFocus = () => {
        setTransactionListData([])
        if (pageNumber != 1) {
            setPageNumber(1)
        } else {
            setPageNumber(1)
            transactionListRequest(2)
        }
    }

    const clearTextInput = async () => {
        if (searchValue) {
            setSearchValue('')
        }
    }

    const calendar = (value) => {
        setFilterShowing(value);
        setActive(value);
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

    const showFilters = () => {
        return (
            <Modal
                transparent={true}
                visible={isFilterShowing}>
                <View style={styles.modalContainerStyle}>
                    <View style={styles.modalViewStyle}>
                        <Text style={styles.modalTitleStyle}>Select Date</Text>

                        <View style={{ flexDirection: 'row', justifyContent: 'space-evenly' }}>
                            <TouchableOpacity onPress={() => setOpen(true)}>
                                <Text style={{ fontSize: 17, fontFamily: Fonts.MontserratMedium, paddingBottom: 10 }}>
                                    Start Date
                                </Text>
                                <Text style={{ borderWidth: 1, padding: 5, borderRadius: 10, fontSize: 15 }}>
                                    {selectedStartDate ? `${selectedStartDate.toLocaleDateString()}` : 'MM/DD/YYYY'}
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => setClose(true)}>
                                <Text style={{ fontSize: 17, fontFamily: Fonts.MontserratMedium, paddingBottom: 10 }}>End Date</Text>
                                <Text style={{ borderWidth: 1, padding: 5, borderRadius: 10, fontSize: 15 }}>
                                    {selectedEndDate ? `${selectedEndDate.toLocaleDateString()}` : 'MM/DD/YYYY'}
                                </Text>
                            </TouchableOpacity>
                        </View>

                        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', }}>
                            <TouchableOpacity style={{ marginTop: 20, paddingTop: 10, paddingHorizontal: 10 }}
                                onPress={() => {
                                    calendar(false)
                                    setSelectStartDate(new Date())
                                    setSelectEndDate(new Date())
                                }}>
                                <Text style={styles.modalButtonStyle}>Reset</Text>
                            </TouchableOpacity>

                            <TouchableOpacity style={{ marginTop: 20, paddingTop: 10, paddingStart: 10 }}
                                onPress={() => {
                                    setFilFlag(true)
                                    setFilterShowing(false)
                                    transactionListRequest(true)
                                }}>
                                <Text style={styles.modalButtonStyle}>Ok</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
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
                <ImageBackground resizeMode='stretch' source={Images.SHADOW} style={styles.bagroundStyle}>
                    <Text style={styles.titleTextStyle}>Transaction History</Text>
                    <View style={[constantStyle.transparentCardStyle, { flex: 1 }]}>
                        <View style={styles.filterContainer}>

                            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
                                <TextInput
                                    style={styles.textInputStyle}
                                    placeholderTextColor={"grey"}
                                    onChangeText={(value) => setSearchValue(value)}
                                    value={searchValue.toString()}
                                    placeholder="Search"
                                    returnKeyType='search'
                                // onBlur={handleInputFocus}
                                />
                                <TouchableOpacity style={styles.filterStyle}
                                    onPress={() => clearTextInput()}>
                                    {searchValue ?
                                        <Text style={{ color: 'white' }}>X</Text>
                                        : <Image source={Images.SEARCH}></Image>
                                    }
                                </TouchableOpacity>
                            </View>


                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <TouchableOpacity style={styles.filterStyle}
                                    onPress={() => calendar(true)}>
                                    {/* //setDateRangeShowing(true)}> */}
                                    <Image source={Images.CALENDAR}></Image>
                                    {selectedStartDate ?
                                        <View style={styles.filterApplyView} />
                                        : null
                                    }
                                </TouchableOpacity>
                            </View>

                        </View>

                        {isLoading ?
                            <View style={{ marginTop: 20 }}>
                                <ActivityIndicator size={"large"} color={"#fff"} />
                            </View>
                            :
                            <FlatList
                                data={transactionListData}
                                showsVerticalScrollIndicator={false}
                                renderItem={renderItem}
                                keyExtractor={(item, index) => index.toString()}
                                listKey="1.1"
                                style={{ marginTop: 10 }}
                                ListEmptyComponent={renderEmptyView}
                                onEndReached={loadMoreData}
                                onEndReachedThreshold={0.9}
                                contentContainerStyle={{ flex: 1 }}
                            />
                            }

                    </View>
                </ImageBackground>
            </ImageBackground>

            {showFilters()}

            <DatePicker
                mode='date'
                modal
                open={open}
                date={selectedStartDate}
                onConfirm={(date) => {
                    setOpen(false)
                    setSelectStartDate(date)
                }}
                onCancel={() => {
                    setOpen(false)
                }}
            />

            <DatePicker
                mode='date'
                modal
                open={close}
                date={selectedEndDate}
                onConfirm={(date) => {
                    setClose(false)
                    setSelectEndDate(date)
                }}
                onCancel={() => {
                    setClose(false)
                }}
            />

            <CustomRangeDatePicker
                isShowing={isDateRangeShowing}
                onDateSelect={(startDate, endDate) => {
                    setDateRangeShowing(false)
                    if (startDate & endDate) {
                        setSelectStartDate(moment(startDate).format('MM/DD/YYYY'))
                        setSelectEndDate(moment(endDate).format('MM/DD/YYYY'))
                    } else {
                        setSelectStartDate('')
                        setSelectEndDate('')
                    }
                    console.log("Date=>>>>>>", startDate, endDate, moment(startDate).format('MM/DD/YYYY'))
                }}
                onClose={() => setDateRangeShowing(false)} />

        </SafeAreaView>
    )
}

export default Transactions