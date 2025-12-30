import React, { useEffect, useState, useMemo } from 'react';
import { SafeAreaView, ScrollView, Text, View, Image, ImageBackground, FlatList, TouchableOpacity, TextInput, Dimensions } from 'react-native';

import MyStatusBar from './../../components/MyStatusBar';
import Images from '../../constants/Images';
import Header from '../../components/Header'
import styles from './style';

const OurPartners = ({ navigation }) => {
    const DATA = [
        { id: '1', img: Images.DIMENSION11 },
        { id: '2', img: Images.LBANK },
        { id: '3', img: Images.FLEXSIN },
        { id: '4', img: Images.DECA },
        { id: '5', img: Images.PATRICIA },
        { id: '6', img: Images.REEF },
    ];

    const renderItem = ({ item }) => {
        return (
            // <View style={{marginVertical: 10, marginHorizontal: 30, justifyContent: 'center', alignItems: 'center', borderColor: '#5B6EED', borderWidth: 1, borderRadius: 100, height: 70 }}>
            <ImageBackground style={{ marginVertical: 10, height: 70, marginHorizontal: 40, justifyContent: 'center', alignItems: 'center', }} resizeMode='stretch' source={Images.OUTER_RECT}>
                <Image source={item.img} />
            </ImageBackground>

            // </View>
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
                <View style={{ paddingTop: 40 }}>
                    <ImageBackground style={{ height: 500 }} source={Images.OURPARTNERSBG} />
                    <Text style={[styles.titleTextStyle, { marginTop: -500 }]}>Our partners</Text>

                    <FlatList
                        showsVerticalScrollIndicator={false}
                        data={DATA}
                        // extraData={data}
                        renderItem={(item) => renderItem(item)}
                        keyExtractor={(item, index) => index}
                    />
                </View>
            </ImageBackground>
        </SafeAreaView>
    )
}
export default OurPartners