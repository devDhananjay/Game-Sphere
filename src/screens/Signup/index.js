import "@walletconnect/react-native-compat";
import React, {useState } from 'react';
import {
    SafeAreaView, 
    ScrollView, 
    Text, 
    View, Image, ImageBackground,
   TouchableOpacity, Keyboard, ActivityIndicator
} from 'react-native';

import MyStatusBar from '../../components/MyStatusBar';
import { BASE_URL2 } from "../../constants/URLConstants";
import { CustomTextInput } from "../../components/CustomTextInput";
import CustomButton from '../../components/CustomButton';
import constantStyle from '../../constants/style'; 
import Images from '../../constants/Images';
import styles from './style';
import { Fonts } from "../../constants/Fonts";

const Signup = ({ navigation }) => {
    const [inputs, setInputs] = useState({
        email: '',
        password: '',
        mobile: '',
        username: ''
    });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const handleOnChange = (text, input) => {
        setInputs(prevState => ({ ...prevState, [input]: text.trim() }));
    };

    const handleError = (errorMsg, input) => {
        setErrors(prevState => ({ ...prevState, [input]: errorMsg }));
    };

    const validate = () => {
        Keyboard.dismiss();
        let flag = true;
        const email_format = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/; //email format
        const uppercaseRegExp = /(?=.*?[A-Z])/; // check for upper case
        const pass_format = /[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/; // password format
        const user_name = /^\w[\w.]{2,18}\w$/;

        // email validation
        if (!inputs.email) {
            handleError('Please enter email address', 'email');
            flag = false;
        } else if (!inputs.email.match(email_format)) {
            handleError('Please enter valid email address', 'email');
            flag = false;
        }

        // username validation
        if (!inputs.username) {
            handleError('Please enter username', 'username');
            flag = false;
        } else if (!inputs.username.match(user_name)) {
            handleError('Please enter valid username', 'username');
            flag = false;
        }

        // mobile no. validation
        if (inputs.mobile.length < 8 || inputs.mobile.length > 15) {
            handleError('Mobile number should be between 8 to 15 characters', 'mobile');
            flag = false;
        }

        // username validation
        if (!inputs.username) {
            handleError('Please enter username', 'username');
            flag = false;
        }

        // password validation
        if (!inputs.password) {
            handleError('Please enter password', 'password');
            flag = false;
        } else if (inputs.password.length < 8 || inputs.password.length > 15) {
            handleError('Password should be between 8 to 15 characters.', 'password');
            flag = false;
        } else if (!pass_format.test(inputs.password)) {
            handleError('Password should contain a special character.', 'password');
            flag = false;
        } else if (!(/\d/.test(inputs.password))) {
            handleError("Password should contain a number.", 'password');
            flag = false;
        } else if (!inputs.password.match(uppercaseRegExp)) {
            handleError("Password should contain a uppercase.", 'password');
            flag = false;
        }

        // if flag is true call next function
        if (flag) {
            register()
        }
    }

    const register = async () => {
        try {
            setIsLoading(true);
            const response = await fetch(BASE_URL2 + 'userRegister', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    "userName": inputs.username,
                    "email": inputs.email,
                    "mobile": inputs.mobile,
                    "password": inputs.password
                })
            })
            const json = await response.json();
            console.log(json)
            if(json.code === 200) {
                navigation.navigate('SuccessSignup');
            } else if (json.code === 500) {
                alert(json.message)
            }
            setIsLoading(false);
        }
        catch (error) {
            alert("Network error! Please try again later")
            console.log(error)
            setIsLoading(false)
        }
    }

    const navigate = () => {
        navigation.navigate('Signin')
        setErrors({});
    }

    return (
        <SafeAreaView style={styles.container}>
            <MyStatusBar />
            <ImageBackground style={{ flex: 1 }} source={Images.BG}>
                <View style={styles.headerContainer}>
                    <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                        <Image source={Images.LOGO} />
                    </TouchableOpacity>
                </View>
                <ScrollView automaticallyAdjustKeyboardInsets={true} showsVerticalScrollIndicator={false}>
                    <ImageBackground resizeMode='stretch' source={Images.SHADOW} style={styles.shadowBgStyle}>
                    <View style={[constantStyle.transparentCardStyle]}>
                        <View style={{ marginBottom: 20, alignItems:'center' }}>
                            <Image source={Images.APP_LOGO} />
                        </View>
                        <Text style={{ fontSize: 24, color: "#fff", fontFamily:Fonts.MontserratMedium, marginBottom: 10, textAlign: 'center' }}>CREATE WALLET</Text>
                        <CustomTextInput
                            onChangeText={text => handleOnChange(text, 'username')}
                            placeholder='Username*'
                            autoCapitalize='none'
                            error={errors.username}
                            onFocus={() => {
                                handleError(null, 'username')
                            }}
                        />
                        <CustomTextInput
                            onChangeText={text => handleOnChange(text, 'email')}
                            placeholder='Email*'
                            keyboardType="email-address"
                            autoCapitalize='none'
                            error={errors.email}
                            onFocus={() => {
                                handleError(null, 'email')
                            }}
                        />
                        <CustomTextInput
                            onChangeText={text => handleOnChange(text, 'mobile')}
                            placeholder='Mobile*'
                            keyboardType="number-pad"
                            autoCapitalize='none'
                            error={errors.mobile}
                            onFocus={() => {
                                handleError(null, 'mobile')
                            }}
                        />
                        <CustomTextInput
                            onChangeText={text => handleOnChange(text, 'password')}
                            placeholder='Password*'
                            textContentType="oneTimeCode"
                            autoCapitalize='none'
                            error={errors.password}
                            image={Images.show_icon}
                            image2={Images.hide_icon}
                            password
                            onFocus={() => {
                                handleError(null, 'password')
                            }}
                        />
                        <CustomButton
                            title={isLoading ? <ActivityIndicator size="small" color="#fff" /> : "Create Wallet"}
                            onPress={() => validate()}
                            disabled={isLoading}
                        />
                        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginVertical: 40 }}>
                            <Text style={{ fontSize: 15, color: '#fff', fontFamily: Fonts.MontserratBold }}>Already have a wallet ?</Text>
                            <TouchableOpacity onPress={() => navigate()}>
                                <Text style={{ fontSize: 15, color: '#0d6efd', fontFamily: Fonts.MontserratBold }}>  Connect.</Text>
                            </TouchableOpacity>
                        </View>
                        </View>
                    </ImageBackground>
                </ScrollView>
            </ImageBackground>
        </SafeAreaView>
    )
}

export default Signup;