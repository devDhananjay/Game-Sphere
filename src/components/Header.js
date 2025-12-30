import React, { useState, useEffect, useContext } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Image, Modal, TextInput, ActivityIndicator, Alert, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import Images from '../constants/Images';
import { Fonts } from '../constants/Fonts';
import { Dropdown } from 'react-native-element-dropdown';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from '../context/AuthContext';
import Clipboard from '@react-native-clipboard/clipboard';
import axios from 'axios';

const data = [
    { label: 'Disconnect wallet', value: 'Disconnect wallet' }
];

const Header = ({ navigation }) => {
    const { logout, userInfo } = useContext(AuthContext);
    const [deleteModalVisible, setDeleteModalVisible] = useState(false);
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const copyToClipboard = (address) => {
        Clipboard.setString(address);
    };

    const handleDeleteRequest = async () => {
        if (!firstName.trim() || !lastName.trim() || !email.trim() || !message.trim()) {
            Alert.alert('Error', 'Please fill all fields');
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post(
                'https://api.game-sphere.io/user/contact-us',
                {
                    firstName: firstName,
                    lastName: lastName,
                    email: email,
                    message: message
                },
                {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );

            if (response.data.status === true) {
                Alert.alert('Success', 'Your account deletion request has been submitted successfully', [
                    {
                        text: 'OK',
                        onPress: () => {
                            setDeleteModalVisible(false);
                            setFirstName('');
                            setLastName('');
                            setEmail('');
                            setMessage('');
                        }
                    }
                ]);
            } else {
                Alert.alert('Error', response.data.message || 'Something went wrong');
            }
        } catch (error) {
            Alert.alert('Error', error.response?.data?.message || 'Failed to submit request');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Image source={Images.LOGO} />
            
            <TouchableOpacity onPress={() => setDeleteModalVisible(true)}>
                <Image source={Images.userDelete} style={{ height: 40, width: 40 }} resizeMode='contain' />
            </TouchableOpacity>

            <Dropdown
                style={styles.dropdown}
                containerStyle={styles.containerStyle}
                itemTextStyle={styles.itemTextStyle}
                data={data}
                maxHeight={150}
                labelField="label"
                valueField="value"
                onChange={item => {
                    logout()
                }}
                renderLeftIcon={() => (
                    <View style={styles.dropDownContainer}>
                        <TouchableOpacity onPress={() => copyToClipboard(userInfo?.address)}>
                            <Text numberOfLines={1} style={styles.textStyle}>
                                {userInfo?.address && userInfo?.address.length > 0 
                                    ? `${userInfo?.address.slice(0, 6)}...${userInfo?.address.slice(-4)}` 
                                    : '...'}
                            </Text>
                        </TouchableOpacity>
                        <View style={styles.colorViewStyle}></View>
                    </View>
                )}
            />

            {/* Delete Account Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={deleteModalVisible}
                onRequestClose={() => setDeleteModalVisible(false)}
            >
                <KeyboardAvoidingView 
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.modalOverlay}
                >
                    <View style={styles.modalContainer}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Delete Account Request</Text>
                            <TouchableOpacity onPress={() => setDeleteModalVisible(false)}>
                                <Text style={styles.closeButton}>✕</Text>
                            </TouchableOpacity>
                        </View>

                        <ScrollView 
                            showsVerticalScrollIndicator={false}
                            keyboardShouldPersistTaps="handled"
                            contentContainerStyle={styles.scrollContent}
                        >
                            <Text style={styles.modalDescription}>
                                Please fill in the details below to submit your account deletion request.
                            </Text>

                            <TextInput
                                style={styles.input}
                                placeholder="First Name"
                                placeholderTextColor="#999"
                                value={firstName}
                                onChangeText={setFirstName}
                            />

                            <TextInput
                                style={styles.input}
                                placeholder="Last Name"
                                placeholderTextColor="#999"
                                value={lastName}
                                onChangeText={setLastName}
                            />

                            <TextInput
                                style={styles.input}
                                placeholder="Email"
                                placeholderTextColor="#999"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />

                            <TextInput
                                style={[styles.input, styles.messageInput]}
                                placeholder="Reason for deletion (optional)"
                                placeholderTextColor="#999"
                                value={message}
                                onChangeText={setMessage}
                                multiline
                                numberOfLines={4}
                                textAlignVertical="top"
                            />

                            <TouchableOpacity
                                style={[styles.submitButton, loading && styles.submitButtonDisabled]}
                                onPress={handleDeleteRequest}
                                disabled={loading}
                            >
                                {loading ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text style={styles.submitButtonText}>Submit Request</Text>
                                )}
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: 20,
        marginTop: 10
    },
    dropDownContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 7
    },
    textStyle: {
        fontSize: 13,
        color: 'white',
        fontFamily: Fonts.MontserratLight
    },
    colorViewStyle: {
        marginLeft: 15,
        height: 20,
        width: 20,
        backgroundColor: '#69C6E1',
        borderRadius: 15
    },
    dropdown: {
        height: 50,
        borderColor: '#F3D453',
        borderWidth: 1,
        borderRadius: 15,
        paddingHorizontal: 8,
    },
    containerStyle: {
        backgroundColor: '#151632',
        borderColor: '#F3D453',
        marginTop: 2,
        borderRadius: 16
    },
    selectedTextStyle: {
        backgroundColor: '#151632',
        borderColor: '#F3D453',
        marginTop: 2,
        borderRadius: 16
    },
    itemTextStyle: {
        color: '#fff',
        fontSize: 12,
        fontFamily: Fonts.MontserratRegular
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
    },
    modalContainer: {
        backgroundColor: '#1a1a2e',
        borderRadius: 20,
        padding: 20,
        width: '100%',
        maxWidth: 400,
        maxHeight: '80%',
        borderWidth: 1,
        borderColor: '#F3D453'
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15
    },
    scrollContent: {
        paddingBottom: 20
    },
    modalTitle: {
        fontSize: 20,
        fontFamily: Fonts.MontserratBold,
        color: '#F3D453'
    },
    closeButton: {
        fontSize: 24,
        color: '#fff',
        fontFamily: Fonts.MontserratBold
    },
    modalDescription: {
        fontSize: 13,
        color: '#ccc',
        fontFamily: Fonts.MontserratRegular,
        marginBottom: 20
    },
    input: {
        backgroundColor: '#151632',
        borderWidth: 1,
        borderColor: '#69C6E1',
        borderRadius: 10,
        padding: 12,
        marginBottom: 15,
        color: '#fff',
        fontFamily: Fonts.MontserratRegular,
        fontSize: 14
    },
    messageInput: {
        height: 100,
        paddingTop: 12
    },
    submitButton: {
        backgroundColor: '#F3D453',
        borderRadius: 10,
        padding: 15,
        alignItems: 'center',
        marginTop: 10
    },
    submitButtonDisabled: {
        opacity: 0.6
    },
    submitButtonText: {
        color: '#151632',
        fontSize: 16,
        fontFamily: Fonts.MontserratBold
    }
});

export default Header;









// import React, { useState, useEffect, useContext } from 'react';
// import { View, TouchableOpacity, Text, StyleSheet, Image } from 'react-native';
// import Images from '../constants/Images';
// import { Fonts } from '../constants/Fonts';
// import { Dropdown } from 'react-native-element-dropdown';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { AuthContext } from '../context/AuthContext';
// import Clipboard from '@react-native-clipboard/clipboard';

// const data = [
//     { label: 'Disconnect wallet', value: 'Disconnect wallet' }
// ];

// const Header = ({ navigation}) => {
//     const { logout, userInfo } = useContext(AuthContext);

//     const copyToClipboard = (address) => {
//         Clipboard.setString(address);
//     };

//     return (
//         <View style={styles.container}>
//             <Image source={Images.LOGO} />
//             <Image source={Images.userDelete} style={{ height: 40, width: 40 }} resizeMode='contain' />

//             <Dropdown
//                 style={styles.dropdown}
//                 containerStyle={styles.containerStyle}
//                 itemTextStyle={styles.itemTextStyle}
//                 data={data}
//                 maxHeight={150}
//                 labelField="label"
//                 valueField="value"
//                 onChange={item => {
//                     logout()
//                 }}
//                 renderLeftIcon={() => (
//                     <View style={styles.dropDownContainer}>
//                         <TouchableOpacity onPress={() => copyToClipboard(userInfo?.address)}>
//                             <Text numberOfLines={1} style={styles.textStyle}>{userInfo?.address && userInfo?.address.length > 0 ? `${userInfo?.address.slice(0, 6)}...${userInfo?.address.slice(-4)}` : '...'}</Text>
//                         </TouchableOpacity>
//                         <View style={styles.colorViewStyle}></View>
//                     </View>
//                 )}
//             />
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         alignItems: 'center',
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         marginHorizontal: 20,
//         marginTop: 10
//     },
//     dropDownContainer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         borderRadius: 10,
//         paddingHorizontal: 10,
//         paddingVertical: 7
//     },
//     textStyle: {
//         fontSize: 13,
//         color: 'white',
//         fontFamily: Fonts.MontserratLight
//     },
//     colorViewStyle: {
//         marginLeft: 15,
//         height: 20,
//         width: 20,
//         backgroundColor: '#69C6E1',
//         borderRadius: 15
//     },
//     dropdown: {
//         height: 50,
//         borderColor: '#F3D453',
//         borderWidth: 1,
//         borderRadius: 15,
//         paddingHorizontal: 8,
//     },
//     containerStyle: {
//         backgroundColor: '#151632',
//         borderColor: '#F3D453',
//         marginTop: 2,
//         borderRadius: 16
//     },
//     selectedTextStyle:{
//         backgroundColor: '#151632',
//         borderColor: '#F3D453',
//         marginTop: 2,
//         borderRadius: 16
//     },
//     itemTextStyle: {
//         color: '#fff',
//         fontSize: 12,
//         fontFamily: Fonts.MontserratRegular
//     }
// });

// export default Header;
