import "@walletconnect/react-native-compat";
import React, { useContext, useState } from 'react';
import {
    SafeAreaView, ScrollView, Text, View, Image, ImageBackground,
    TouchableOpacity,
    ActivityIndicator,
} from 'react-native';

import { AuthContext } from "../../context/AuthContext";
import constantStyle from '../../constants/style';

import MyStatusBar from '../../components/MyStatusBar';
import { CustomTextInput } from "../../components/CustomTextInput";
import CustomButton from '../../components/CustomButton';
import Images from '../../constants/Images';
import styles from './style';
import { Fonts } from "../../constants/Fonts";

const Signin = ({ navigation }) => {
    const { validate, isLoading, handleError, errors } = useContext(AuthContext);
    const [inputs, setInputs] = useState({
        email: '',
        password: '',
    });
    
    const handleOnChange = (text, input) => {
        setInputs(prevState => ({ ...prevState, [input]: text.trim() }));
    };

    return (
        <SafeAreaView style={styles.container}>
            <MyStatusBar />
            <ImageBackground style={{ flex: 1 }} source={Images.BG}>
                <View style={styles.headerContainer}>
                    <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                        <Image source={Images.LOGO} />
                    </TouchableOpacity>
                </View>
                <ScrollView automaticallyAdjustKeyboardInsets={true}>
                    <ImageBackground resizeMode='stretch' source={Images.SHADOW} style={styles.shadowBgStyle}>
                        <View style={[constantStyle.transparentCardStyle]}>
                        <View style={{ marginBottom: 20,  alignItems:'center' }}>
                            <Image source={Images.APP_LOGO} />
                        </View>
                        <Text style={{ fontSize: 24, color: "#fff", marginBottom: 10, fontFamily: Fonts.MontserratMedium, textAlign: 'center' }}>CONNECT WALLET</Text>
                        <CustomTextInput
                            onChangeText={text => handleOnChange(text, 'email')}
                            placeholder='Email'
                            keyboardType="email-address"
                            autoCapitalize='none'
                            error={errors.email}
                            onFocus={() => {
                                handleError(null, 'email')
                            }}
                        />
                        <CustomTextInput
                            
                            placeholder="Password"
                            password
                            onChangeText={text => handleOnChange(text, 'password')}
                            autoCapitalize='none'
                            image={Images.show_icon}
                            image2={Images.hide_icon}
                            error={errors.password}
                            onFocus={() => {
                                handleError(null, 'password')
                            }}
                        />
                        <CustomButton
                            title={isLoading ? <ActivityIndicator size={"small"} color={"#fff"} /> : "Connect Wallet"}
                            onPress={() => validate(inputs.email, inputs.password, navigation, handleError())}
                        />
                         <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginVertical: 40 }}>
                            <Text style={{ fontSize: 15, color: '#fff', fontFamily: Fonts.MontserratMedium }}>Doesn't have a wallet yet?</Text>
                            <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                                <Text style={{ fontSize: 15, color: '#0d6efd', fontWeight: '700', fontFamily: Fonts.MontserratMedium }}>  Create one.</Text>
                            </TouchableOpacity>
                        </View>
                        </View>
                    </ImageBackground>
                </ScrollView>
            </ImageBackground>
        </SafeAreaView>
    )
}

export default Signin;