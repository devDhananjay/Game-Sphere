import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, Image, View, ImageBackground, FlatList } from 'react-native';
import { Fonts } from '../constants/Fonts';
import Colors from '../constants/colors';
import Images from '../constants/Images';

const CustomCard = ({ TOUCHABLETEXT, CARD, title }) => {
    const [data, setData] = useState(TOUCHABLETEXT)

    const getActiveText = (id) => {
        const update = TOUCHABLETEXT.map((element, index) => {
            if (element.id == id) {
                return { ...element, active: !element.value }
            } else {
                return { ...element, active: false }
            }
        })
        setData([...update])
    }

    const renderItem = ({ item }) => {
        return (
            <View style={styles.renderListContainer}>
                <ImageBackground source={Images.CARD_BG} style={styles.bgroundStyle} resizeMode='contain' imageStyle={{ borderRadius: 10 }}>
                    <Image source={Images.LOGO} />
                </ImageBackground>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.descText}>{item.desc}</Text>
                <View style={styles.lineStyle} />
                <View style={styles.flexRowSpace}>
                    <View style={styles.flexRow}>
                        <Image source={Images.logo} style={{ width: 30, height: 30 }} resizeMode='contain' />
                        <Text style={styles.pointsText}>{item.points}</Text>
                    </View>
                    <View style={styles.flexRow}>
                        <Image source={Images.LIKE_ICON} style={{ width: 20, height: 30 }} resizeMode='contain' />
                        <Text style={styles.pointsText}>{item.likes}</Text>
                    </View>
                </View>
            </View>
        )
    }

    return (
        <View style={styles.cardStyle}>
            <Text style={styles.recentTransTextStyle}>{title}</Text>
            <View style={styles.flexRowEvenly}>
                {data.map((item, index) => {
                    return (
                        <TouchableOpacity key={index} onPress={() => getActiveText(item.id)}>
                            <View style={item.active && styles.activeStyle}>
                                <Text style={[styles.touchableTextStyle, { color: item.active ? Colors.white : '#767676' }]}>{item.content}</Text>
                            </View>
                        </TouchableOpacity>
                    )
                })}
            </View>
            <FlatList
                showsHorizontalScrollIndicator={false}
                horizontal={true}
                data={CARD}
                renderItem={renderItem}
                keyExtractor={item => item.id}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    cardStyle: {
        backgroundColor: '#222222',
        borderColor: '#767676',
        borderWidth: 1.5,
        borderRadius: 10,
        marginBottom: 20
    },
    flexRowEvenly: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        marginBottom: 10
    },
    flexRowSpace: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    flexRow: {
        flexDirection: 'row',
    },
    touchableTextStyle: {
        fontSize: 18,
        fontFamily: Fonts.MontserratRegular,
        fontWeight: '600',
        paddingHorizontal: 7,
        paddingVertical: 3
    },
    recentTransTextStyle: {
        color: Colors.white,
        fontSize: 23,
        letterSpacing: 1,
        fontFamily: Fonts.MontserratSemiBold,
        margin: 15
    },
    activeStyle: {
        borderColor: Colors.white,
        borderWidth: 1,
    },
    renderListContainer: {
        margin: 20,
        backgroundColor: '#4066E0',
        padding: 20,
        borderRadius: 10
    },
    cardTitle: {
        fontSize: 16,
        color: Colors.white,
        fontFamily: Fonts.MontserratSemiBold
    },
    descText: {
        fontSize: 16,
        color: Colors.white,
        fontFamily: Fonts.MontserratRegular
    },
    bgroundStyle: {
        padding: 20,
        width: 200,
        height: 200,
        justifyContent: 'center',
        alignItems: 'center'
    },
    lineStyle: {
        height: 1,
        backgroundColor: '#eeeeee',
        marginVertical: 10
    },
    pointsText: {
        fontSize: 16,
        fontFamily: Fonts.MontserratSemiBold,
        color: Colors.white,
        marginLeft: 5,
        alignSelf: 'center'
    },
    likesText: {
        fontSize: 16,
        fontFamily: Fonts.MontserratRegular,
        color: Colors.white,
        marginLeft: 5,
        alignSelf: 'center'
    }
});

export default CustomCard;