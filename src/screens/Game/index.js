import React, { useContext } from "react";
import { View, Text, SafeAreaView, ImageBackground, ScrollView, Image } from 'react-native';
import { numberConverter } from "../../utils/utility";
import Header from '../../components/Header'
import constantStyle from '../../constants/style';
import MyStatusBar from './../../components/MyStatusBar';
import Images from "../../constants/Images";
import styles from "./style";
import { AuthContext } from "../../context/AuthContext";
import { Fonts } from "../../constants/Fonts";

const Supercat = ({ navigation }) => {
    const { usdRate, userInfo } = useContext(AuthContext);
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
                            <View>
                                <Text style={styles.textStyle1}>USD Total:</Text>
                                <Text style={styles.textStyle2}>{`$ ${numberConverter(usdRate)}`}</Text>
                            </View>
                            <View style={{ flexDirection: 'row', marginTop: 10, alignContent: 'center' }}>
                                <Text style={{ fontSize: 21, color: '#fff', fontFamily: Fonts.MontserratLight }}>GSP Balance:</Text>
                                <View style={styles.viewCoinStyle}>
                                    <Image source={Images.SMALL_TOKEN} />
                                    <Text style={styles.textStyle3}>{`${numberConverter(userInfo?.gspBalance)} `}</Text>
                                </View>
                            </View>
                        </View>
                        <View style={[constantStyle.transparentCardStyle, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 25, marginTop: 20 }]}>
                            <View style={{width: '67%'}}>
                                <Text style={{fontSize: 17, color: '#fff', marginBottom: 10, fontFamily: Fonts.MontserratLight}}>Super Cat</Text>
                                <Text style={{fontSize: 14, color: '#fff', marginBottom: 3, fontFamily: Fonts.MontserratBold}}>Game Sphere</Text>
                                <Text style={{fontSize: 12, color: '#fff', fontFamily: Fonts.MontserratLight}}>
                                Innovative Cat Game where Gamers can Collect Coins by Running at Different Levels.
                                     </Text>
                            </View>
                            <Image source={Images.supercat} style={{ width: 80, height: 65 }} borderRadius={15} resizeMode='contain'/>
                        </View>
                        <View style={[constantStyle.transparentCardStyle, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 25, marginTop: 20 }]}>
                            <View style={{width: '67%'}}>
                                <Text style={{fontSize: 17, color: '#fff', marginBottom: 10, fontFamily: Fonts.MontserratLight}}>Name of the game</Text>
                                <Text style={{fontSize: 14, color: '#fff', marginBottom: 3, fontFamily: Fonts.MontserratBold}}>Game Studio Name</Text>
                                <Text style={{fontSize: 12, color: '#fff', fontFamily: Fonts.MontserratLight}}>
                                Some info about game
                                     </Text>
                            </View>
                            {/* <Image style={{ width: 100, height: 75 }} borderRadius={15} /> */}
                        </View>
                    </ImageBackground>
                </ScrollView>
            </ImageBackground>
        </SafeAreaView>
    )
}

export default Supercat;