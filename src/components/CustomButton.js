import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Image } from 'react-native';
import { Fonts } from '../constants/Fonts';

// const CustomButton = ({ title, icon, onPress, style }) => {
const CustomButton = (props) => {
    return (
        <TouchableOpacity style={[styles.button, props.style]}
            onPress={props.onPress}>
            <Text style={styles.text}>
                {props.title}
            </Text>

            {props.icon ?
                <Image
                    source={props.icon}
                    style={styles.iconStyle}
                />
                : null
            }
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        marginTop: 20,
        borderColor: 'white',
        borderRadius: 15,
        borderWidth: 1,
        padding: 10,
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center'
    },
    text: {
        color: 'white',
        marginEnd: 5,
        fontSize: 14,
        textAlign: 'center',
        fontFamily: Fonts.MontserratMedium
    },
    iconStyle: {
        // width: 10,
        // height: 10
    }
});

export default CustomButton;
