import React, { useState } from 'react';
import { View, Text, TextInput, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Fonts } from '../constants/Fonts';

const CustomTextInput = ({ onPress, password, image, image2, error, onFocus = () => { }, ...props }) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hidePassword, setHidePassword] = useState(password);

    return (
        <>
            <View style={[styles.textInputContainer, { borderColor: error ? 'rgb(227, 7, 175)' : 'rgba(147,140,188,.2)' }]}>
                <TextInput
                    placeholderTextColor={'#fff'}
                    secureTextEntry={hidePassword}
                    style={styles.textInputStyle}
                    onFocus={() => {
                        onFocus();
                        setIsFocused(true);
                    }}
                    onBlur={() => setIsFocused(false)}
                    {...props}
                />
            </View>
            {error && <Text numberOfLines={2} style={styles.errorMsg}>{error}</Text>}
        </>
    );
}

const styles = StyleSheet.create({
    textInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 15,
        borderColor: 'rgba(147,140,188,.2)',
        backgroundColor: 'rgba(147,140,188,.2)',
        opacity: 0.9,
        width: '100%',
        marginTop: 15,
        paddingHorizontal: 12,
    },
    textInputStyle: {
        fontSize: 15,
        height: 45,
        width: '90%',
        color: '#fff',
        fontFamily: Fonts.MontserratMedium
    },
    textInputIcon: {
        height: 16,
        width: 25,
    },
    errorMsg: {
        color: 'rgb(227, 7, 175)',
        fontSize: 14,
        paddingLeft: 7,
        paddingTop: 3,
        fontFamily: Fonts.MontserratRegular
    },
})

export { CustomTextInput };