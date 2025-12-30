import React, { useEffect, useState, useMemo } from 'react';
import { SafeAreaView, ScrollView, Text, View, Image, ImageBackground, FlatList, TouchableOpacity, TextInput, Dimensions } from 'react-native';

import MyStatusBar from './../../components/MyStatusBar';
import Images from '../../constants/Images';
import Header from '../../components/Header'
import styles from './style';

const { width } = Dimensions.get("window");

const HowItWorks = ({ navigation }) => {
    const DATA = [
        { id: '1', content: `Access to a variety of games under the Gamesphere ecosystem` },
        { id: '2', content: `Gateway to Gamesphere's native marketplace to buy, sell and trade gaming assets` },
        { id: '3', content: `Low gas fee and fast transactions` }
    ];

    const FAQDATA = [
        { id: '1', isShow: false, heading: `What if I'm not sure which video I need?`, content: `We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.` },
        { id: '2', isShow: false, heading: `What if I'm not sure which video I need?`, content: `We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.` },
        { id: '3', isShow: false, heading: `What if I'm not sure which video I need?`, content: `We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.` },
        { id: '4', isShow: false, heading: `What if I'm not sure which video I need?`, content: `We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.` },
        { id: '5', isShow: false, heading: `What if I'm not sure which video I need?`, content: `We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.` },
        { id: '6', isShow: false, heading: `What if I'm not sure which video I need?`, content: `We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.We have expert local production crews in over 70 cities worldwide.` },
    ]

    const [indexDot, setIndexDot] = useState(0);
    const [faqData, setFaqData] = useState(FAQDATA)

    const onChangeDot = (event) => {
        setIndexDot(Math.ceil(event.nativeEvent.contentOffset.x / width));
    };

    const renderPagination = useMemo(() => {
        return (
            <View style={styles.wrapPagination}>
                {DATA.map((_, index) => {
                    return (
                        <View
                            key={index}
                            style={[
                                styles.dot,
                                {
                                    backgroundColor:
                                        indexDot === index ? "#28AFFB" : "#F53640",
                                },
                            ]}
                        />
                    );
                })}
            </View>
        );
    }, [DATA?.length, indexDot]);

    const renderItem = ({ item }) => {
        return (
            <View style={{ width: width, marginVertical: 20, flexDirection: 'row', paddingHorizontal: 40 }}>
                <Text style={styles.itemNumberTextStyle}>{item.id}</Text>
                <Text style={styles.itemContentTextStyle}>{item.content}</Text>
            </View>
        );
    }

    const faqShowHide = (item, index) => {
        const updatedItem = {
            ...item,
            isShow: !item.isShow
        };
        const updatedFaqData = [...faqData];
        updatedFaqData[index] = updatedItem;
        setFaqData(updatedFaqData);
    };

    const renderFAQItem = ({ item, index }) => {
        return (
            <View style={styles.itemFAQContainer}>
                <TouchableOpacity
                    onPress={() => faqShowHide(item, index)}
                    style={styles.itemTouchableView}>
                    <Text style={styles.itemFAQHeadingStyle}>{item.heading}</Text>
                    <Image style={{ transform: [{ rotate: item.isShow ? '180deg' : '0deg' }] }} source={Images.DOWN} />
                </TouchableOpacity>
                {item.isShow ?
                    <Text style={styles.itemFAQContentStyle}>{item.content}</Text>
                    : null
                }
            </View>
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
                <ScrollView style={{ paddingTop: 40 }}>
                    <Text style={styles.titleTextStyle}>HOW IT WORKS?</Text>
                    <ImageBackground resizeMode='stretch' source={Images.SHADOWBG} style={styles.bagroundStyle}>
                        <Image style={{ alignSelf: 'center' }} source={Images.HOWITWORKS} />
                    </ImageBackground>
                    <Text style={styles.contentTextStyle}>{`Gamers will have the option to earn $GSP while they play and use the platform, unlocking access to games, exclusive drops, and community involvement within our ecosystem of Games. $GSP will be able to seamlessly transfer earnings between games, replacing manual transfer.`}</Text>

                    <ImageBackground source={Images.HOWITWORKSSHADOW}>
                        <Text style={styles.titleTextStyle}>KEY FEATURES</Text>
                        <FlatList
                            showsHorizontalScrollIndicator={false}
                            horizontal
                            pagingEnabled
                            data={DATA}
                            renderItem={(item) => renderItem(item)}
                            keyExtractor={(item, index) => index}
                            onMomentumScrollEnd={onChangeDot}
                        />
                        {
                            renderPagination
                        }
                    </ImageBackground>

                    <View style={{ marginTop: 30 }}>
                        <Text style={styles.titleTextStyle}>FAQ</Text>
                        <FlatList
                            showsVerticalScrollIndicator={false}
                            data={faqData}
                            extraData={faqData}
                            renderItem={(item, index) => renderFAQItem(item, index)}
                            keyExtractor={(item, index) => index}
                        />
                    </View>
                </ScrollView>
            </ImageBackground>
        </SafeAreaView>
    )
}

export default HowItWorks