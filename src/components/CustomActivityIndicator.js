import React from 'react';
import { ActivityIndicator, Button, View, Text, StyleSheet, Modal, Linking, TouchableOpacity } from 'react-native';
import Colors from '../constants/colors';
import { BarIndicator } from 'react-native-indicators';
import AppLink from 'react-native-app-link';
//BallIndicator,DotIndicator,MaterialIndicator,PacmanIndicator,PulseIndicator,SkypeIndicator,UIActivityIndicator,WaveIndicator,

const CustomActivityIndicator = (props) => {
    const onPresss = () => {
        AppLink.maybeOpenURL('metamask://', {
            appName: 'MetaMask - Blockchain Wallet',
            appStoreId: '',
            appStoreLocale: '',
            playStoreId: 'io.metamask',
        })
            .then(() => { })
            .catch(err => { });
    };

    return (
        <Modal
            style={{ backgroundColor: '#fff' }}
            transparent={true}
            visible={props.animating}>
            <View style={styles.container}>
                <BarIndicator color={Colors.activityIndicatorColor} count={5} size={50} />
            </View>
        </Modal>
        // <Modal
        //     animationType="slide"
        //     transparent={true}
        //     visible={props.animating}
        //     // visible={true}
        //     >
        //     <View style={styles.centeredView}>
        //         <View style={styles.modalView}>
        //             <BarIndicator color={Colors.activityIndicatorColor} count={5} size={40} />
        //             <View>
        //                 <Text style={styles.textStyle}>MetaMask is connected.</Text>
        //                 <Text style={styles.textStyle}>Please open the Metamask App to sync your account information.</Text>
        //             </View>
        //             <TouchableOpacity 
        //             style={styles.btn} 
        //             onPress={() => onPresss()}
        //             // onPress={() => props.walletConnectRequest()}
        //             >
        //                 <Text style={styles.btnText}>Click here to open</Text>
        //             </TouchableOpacity>
        //         </View>
        //     </View>
        // </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.opacityColor,
    },
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.opacityColor,
    },
    modalView: {
        height: 250,
        width: 250,
        margin: 20,
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 25,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    textStyle: {
        color: Colors.activityIndicatorColor,
        textAlign: 'center',
        fontSize: 17,
    },
    modalText: {
        marginBottom: 15,
        textAlign: 'center',
    },
    btn: {
        // width: 100,
        height: 32,
        backgroundColor: Colors.activityIndicatorColor,
        marginTop: 15,
        paddingHorizontal: 20,
        justifyContent: 'center',
        borderRadius: 10
    },
    btnText: {
        textAlign: 'center',
        color: '#fff',
        fontSize: 17,
        fontWeight: '700',
        marginBottom: 2
    }
});

export default CustomActivityIndicator;