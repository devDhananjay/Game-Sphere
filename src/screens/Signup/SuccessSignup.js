import React from 'react';
import {
    SafeAreaView, View, Image, ImageBackground, Text, TouchableOpacity
} from 'react-native';

import MyStatusBar from '../../components/MyStatusBar';
import Images from '../../constants/Images';
import styles from './style';
import CustomButton from '../../components/CustomButton';
import { Fonts } from '../../constants/Fonts';

const SuccessSignup = ({ navigation }) => {

    return (
        <SafeAreaView style={styles.container}>
            <MyStatusBar />
            <ImageBackground style={{ flex: 1 }} source={Images.BG}>
                <View style={styles.headerContainer}>
                    <Image source={Images.LOGO} />
                </View>
                <ImageBackground resizeMode='stretch' source={Images.SHADOW} style={styles.shadowBgStyle}>
                        <View style={{ marginBottom: 20, alignItems: 'center' }}>
                            <Image source={Images.APP_LOGO} />
                        </View>
                        <View style={{ justifyContent: 'center', alignItems: 'center', marginHorizontal: 20, paddingBottom: 20 }}>
                            <Text style={{ fontSize: 25, color: '#fff', textAlign: 'center', fontFamily: Fonts.MontserratMedium }}>
                                Your wallet has been successfully created on GameSphere.
                            </Text>
                            <CustomButton
                            title={"Continue"}
                            onPress={() => navigation.navigate('Signin')}
                        />
                        </View>
                    </ImageBackground>
            </ImageBackground>
        </SafeAreaView>
    )
}

export default SuccessSignup;