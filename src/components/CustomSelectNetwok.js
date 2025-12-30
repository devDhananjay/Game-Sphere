import React, { useState } from 'react';
import { View, Modal, TouchableOpacity, Text, StyleSheet } from 'react-native';
import Colors from '../constants/colors';

const CustomSelectNetwork = (props) => {
    return (
        <Modal visible={props.visible} animationType="slide" transparent>
            <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                    <Text style={styles.modalHeading}>Select Network</Text>

                    <TouchableOpacity
                        onPress={() => props.selectedNetworkCallBack(1, 'Binance Smart Chain Testnet')}
                        style={styles.modalItemButton}>
                        <Text style={styles.modalItem}>{`Binance Smart Chain Testnet`}</Text>
                        {props.selectedChainId == '1' ?
                            <Text style={styles.tick}>✓</Text>
                            : null
                        }

                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => props.selectedNetworkCallBack(2, 'Polygon Mumbai')}
                        style={styles.modalItemButton}>
                        <Text style={styles.modalItem}>{`Polygon Mumbai`}</Text>
                        {props.selectedChainId == '2' ?
                            <Text style={styles.tick}>✓</Text>
                            : null
                        }
                    </TouchableOpacity>

                    <TouchableOpacity onPress={props.closeModal} style={styles.closeButton}>
                        <Text style={styles.closeButtonText}>Close</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        width: '80%',
        backgroundColor: 'white',
    },
    closeButton: {
        alignSelf: 'flex-end',
        padding: 20,
        marginTop: 10
    },
    closeButtonText: {
        color: 'blue',
    },
    modalHeading: {
        backgroundColor: Colors.black,
        color: Colors.white,
        paddingVertical: 10,
        fontSize: 14,
        textAlign: 'center'
    },
    modalItemButton: {
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center'
    },
    modalItem: {
        flex: 1,
        color: Colors.black,
        paddingVertical: 10,
        fontSize: 14,
    },
    tick: {
        fontSize: 20,
    },
});

export default CustomSelectNetwork;
