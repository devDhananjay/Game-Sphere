import "@walletconnect/react-native-compat";
import React, { useEffect, useState, useCallback, useRef, useContext } from 'react';
import { SafeAreaView, ScrollView, Text, View, Image, ImageBackground, Platform, Linking, TouchableOpacity, FlatList, AppState, Button } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import MyStatusBar from './../../components/MyStatusBar';
import CustomButton from './../../components/CustomButton';
import Images from '../../constants/Images';
import constantStyle from '../../constants/style';
import styles from './style';
import { isEthereumConnect, metamaskConnect, getBNBBalance, getGSPBalance, getTokenRate, functionReady, ready } from '../../utils/MetaMaskConnection'
import { fetchApi } from '../../utils/Api';
import { USER_REGISTER } from '../../constants/URLConstants';
import CustomActivityIndicator from "../../components/CustomActivityIndicator";
import CustomSelectNetwork from "../../components/CustomSelectNetwok";
import Video from 'react-native-video';
import VideoPlayer from 'react-native-video-controls';
import CustomModal from "../../components/CustomModal";

import PushNotification from "react-native-push-notification";

import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = ({ navigation }) => {
    const [chainName, setSelectedChainName] = useState('Binance Smart Chain Testnet')
    const [chainId, setSelectedChainId] = useState('1')
    const [networkModalVisible, setNeworkModalVisible] = useState(false);

    const [isLoading, setLoading] = useState(false)
    const [isWallatConnect, setWalletConnect] = useState(false)
    const [isVideoPause, setVideoPause] = useState(true)

    const [selectedId, setSelectedId] = useState(null);

    const [changeBtn, setChangebtn] = useState(false);

    const [walletBtn, setWalletBtn] = useState(false);

    const TOKENECOSYSTEMDATA = [
        //img: Images.DIMENSION11
        { icon: Images.NFT_MARKETPLACE, heading: 'nft marketplace trading', content: 'the marketplace will have a secondary market where users can buy or sell nfts for the games they play.' },
        { icon: Images.WEB_GAMING_GRANTS, heading: 'Web 3.0 gaming grants', content: 'Game studios will be able to launch their next web3 titles with grants from the community while having an already established fanbase.' },
        { icon: Images.DEVELOPER_REWARDS, heading: 'Developer rewards', content: 'Developers, will be incentivized to keep supporting games after they launch, with token grants.' },
        { icon: Images.GAMESPHERE_MEMBERSHIP_PASS, heading: 'GAMESPHERE MEMBERSHIP PASS', content: 'A membership pass, will allow the players to earn unique benefits and play the newest games earlier.' },
        { icon: Images.WEB_PARTNERSSHIP, heading: 'WEB 3.0 PARTNERSHIPS', content: `GAMESPHERE'S ECOSYSTEM WILL ALLOW GAME STUDIOS TO PARTNER WITH OTHER WEB 3.0 COMPANIES.` },
        { icon: Images.USER_ONBOARDING, heading: 'USER ONBOARDING', content: 'USER ONBOARDING WILL BE ASSISTED BY GAMESPHERE, TO HELP USERS NAVIGATE THE WEB 3.0 ECOSYSTEM.' },
        { icon: Images.PAYMENT_SETTLEMENTS, heading: 'PAYMENT SETTLEMENTS', content: '$GSP WILL BE USED FOR PAYMENTS WITHIN THE ECOSYSTEM BECAUSE OF THE QUICK SETTLEMENT TIMES WITH LOW FEES.' },
        { icon: Images.TRUE_OWNERSHIP, heading: 'True Ownership of in-game', content: 'the marketplace will have a secondary market where users can buy or sell nfts for the games they play.' },
    ];

    const KEYFEATURESDATA = [
        { id: '1', content: `Access to a variety of games under the Gamesphere ecosystem` },
        { id: '2', content: `Gateway to Gamesphere's native marketplace to buy, sell and trade gaming assets` },
        { id: '3', content: `Low gas fee and fast transactions` }
    ]

    const OURMISSIONDATA = [
        { id: '1', content: `To recognize and reward players and developers skill, effort and loyalty.` },
        { id: '1', content: `To empower game developers and have their imagination in creating their games for the users inside a unified ecosystem.` },
        { id: '1', content: `To build a solid foundation for game studios to create their games within the GSP ecosystem. This will create an attraction for creators and users to buy or fund games using $GSP.` }
    ]

    const FAQDATA = [
        { id: '1', isShow: false, heading: `How do I connect to the GSP Wallet?`, content: `If you have connected over the WEB: Click on “Connect Wallet” below the GSP logo on the Landing Page or on the top right corner, once you click on “Connect Wallet” a list of 3rd party wallets will be provided you can choose from the options available and select accordingly. \nIf you are connected on the Mobile App: Click on the “Connect Wallet” below the GSP Logo and it will allow you to connect to the Metamask wallet app and allow you to proceed to login.` },
        { id: '2', isShow: false, heading: `What happens if I loose access to my Web Wallet.`, content: `As your GSP Wallet is connected through a 3rd party wallet you need to follow the instructions of the selected 3rd party wallet at the time of registration.` },
        { id: '3', isShow: false, heading: `How do I add GSP tokens to my Wallet?`, content: `Once you have successfully connected your wallet click on “Buy Tokens” enter the desired number of tokens and click on “Buy GSP” using BNB or Matic.` },
        { id: '4', isShow: false, heading: `How can I use GSP tokens in my games?`, content: `Once you have successfully purchased GSP tokens you can view the list of games available in the GSP ecosystem, click on your choice of game and start playing by spending the GSP tokens.` },
        { id: '5', isShow: false, heading: `What NFTs are available on GSP?`, content: `NFTs are unique digital assets created on the blockchain. They can be everything from gaming items and digital art, to sports collectibles and real-world assets.\nGSP is an Eco System of Games from Different Game Studios. These Game Studios publish their NFT's on our Platform and can be interoperable. You can visit the MarketPlace Link and Choose the Right NFT and buy the NFT through GSP$ Tokens.` },
        { id: '6', isShow: false, heading: `Where can I find new games?`, content: `To know more about more about new games please join our community by clicking on our home page also join our social media pages to get more updates.` },
        { id: '7', isShow: false, heading: `Where is $GSP deployed?`, content: `GameSphere Platform is Deployed on 2 known Chains - Polygon and Binance.` },
        { id: '8', isShow: false, heading: `What is GSP used for?`, content: `GSP can be used for several things\na) Medium of Exchange: GSP$ is the medium of exchange in The GameSphere ecosystem.It will be necessary for making purchases from The GameSphere marketplace. It will allow you to purchase lives, power ups, skins and many more things required to enhance your gaming experience inside the ecosystem.\nb) Gaming Championship: GameSphere community members will be able to participate in the gaming championships with all the games in The GameSphere 's ecosystem.\nc) Play2Earn: Players can potentially earn some GSP$ by playing games.\nd) Selling your Assets: GSP$ allows you to trade and sell your assets like lives, skins, characters, power ups in the games to the other players within the ecosystem through the marketplace.` },
    ]
    const [faqData, setFaqData] = useState(FAQDATA)

    const ROADMAPDATA = [
        { id: '1', icon: Images.QUESTION2, heading: 'Q2 2023', c1: 'Launch of GameSphere Teaser', c2: 'Launch of Website With Wallet', c3: 'Initiating the Fund Raising (Private Sale) - Seed' },
        { id: '2', icon: Images.QUESTION3, heading: 'Q3 2023', c1: 'Launch of Foundation ($GSP)', c2: 'Launch of NFT Marketplace', c3: 'Partners/ Game Studios Onboarding' },
        { id: '3', icon: Images.QUESTION4, heading: 'Q4 2023', c1: 'Public Sale', c2: 'Listing of $GSP on Exchanges', c3: `Game Studios Integration (Open API's/ SDK's)` },
        { id: '4', icon: Images.QUESTION22, heading: 'Q2 2024', c1: '$GSP EcoSystem reaches 50 Active Games', c2: 'Active User base of 500K +', c3: `Launch of Gaming Grants` },
        { id: '5', icon: Images.QUESTION21, heading: 'Q3 2024', c1: 'Active User Base of 1Million +', c2: 'Launch of GameSphere Meta', c3: `Launch of Charity Foundation` },
    ]

    const OURPARTNERSDATA = [
        { id: '1', img: Images.DIMENSION11 },
        { id: '2', img: Images.LBANK },
        { id: '3', img: Images.FLEXSIN },
        { id: '4', img: Images.DECA },
        { id: '5', img: Images.PATRICIA },
        { id: '6', img: Images.REEF },
        { id: '6', img: Images.INVESTMENT },
    ];

    const ourPages = [
        { id: '1', img: Images.FB, linkUrl: 'https://www.facebook.com/gamesphere.io' },
        { id: '2', img: Images.ME_GAME, linkUrl: 'https://t.me/gamespherenews' },
        { id: '3', img: Images.INSTA, linkUrl: 'https://www.instagram.com/gamesphere_io/' },
        { id: '4', img: Images.INVITE, linkUrl: 'https://discord.com/invite/27WgyZKN' },
        { id: '5', img: Images.LINK, linkUrl: 'https://www.linkedin.com/company/gamesphere-io/' }
    ]

    const appState = useRef(AppState.currentState);
    const [appStateVisible, setAppStateVisible] = useState(appState.current);

    useEffect(() => {
        functionReady()
    }, []);

    const createChannel = () => {
        PushNotification.createChannel(
            {
                channelId: "channel-id", // (required)
                channelName: "My channel", // (required)
                channelDescription: "A channel to categorise your notifications", // (optional) default: undefined.
                playSound: false, // (optional) default: true
                soundName: "default", // (optional) See `soundName` parameter of `localNotification` function
                importance: 4, // (optional) default: 4. Int value of the Android notification importance
                vibrate: true, // (optional) default: true. Creates the default vibration patten if true.
            },
            (created) => console.log(`createChannel returned '${created}'`) // (optional) callback returns whether the channel was created, false means it already existed.
        );
    }

    useEffect(() => {
        createChannel()
    }, []);

    const handleNotification = () => {
        PushNotification.localNotification({
            /* Android Only Properties */
            channelId: 'channel-id',
            title: 'Enjoy your GameSphere.',
            message: 'Your Metamask account is synced with GameSphere.',
            date: new Date(Date.now() + 10 * 1000),
            userInfo: {},
            playSound: true,
            soundName: 'default',
            vibrate: true,
            vibration: 300,
        });
    }

    // function sleep(ms) {
    //     return new Promise(resolve => setTimeout(resolve, ms));
    // }

    // useEffect(() => {
    //     const subscription = AppState.addEventListener('change', nextAppState => {
    //         if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
    //             isEthereumConnect(async callback => {
    //                 let val = await AsyncStorage.getItem('click')
    //                 if (callback && val === 'false') {
    //                     await AsyncStorage.setItem('click', 'true')
    //                     sleep(7000).then(async () => {
    //                         walletConnectRequest()
    //                     })
    //                 }
    //             })
    //         }
    //         appState.current = nextAppState;
    //         setAppStateVisible(appState.current);
    //     });

    //     return () => {
    //         subscription.remove();
    //     };
    // }, []);

    useFocusEffect(
        useCallback(() => {
            // Do something when the screen is focused
            global.isSelected = false
            getConnection()
            return () => {
                // Do something when the screen is unfocused
                // Useful for cleanup functions
                setVideoPause(true)
            };
        }, [])
    );


    const getConnection = async () => {
        isEthereumConnect(callBack => {
            if (callBack && global.JWTTOKEN == '') {
                setWalletConnect(false)
                console.log("if callBack", callBack)
            } else if (callBack && global.JWTTOKEN != '') {
                setWalletConnect(callBack)
                console.log(" else if callBack", callBack)
            } else if (!callBack) {
                setWalletConnect(false)
                console.log(" else callBack", callBack)
            }
        })
    }

    // async function wallcon() {
    //     try {
    //         const signClient = await SignClient.init({
    //             //logger: 'debug',
    //             projectId: 'e1854e82b0a6079a3a5caffc7be33126',
    //             relayUrl: 'wss://relay.walletconnect.com',
    //             metadata: {
    //                 name: 'React Native Wallet',
    //                 description: 'React Native Wallet for WalletConnect',
    //                 url: 'https://walletconnect.com/',
    //                 icons: ['https://avatars.githubusercontent.com/u/37784886'],
    //             },
    //         });

    //         console.log("asasas", signClient)
    //     } catch (error) {
    //         console.error(error);
    //     }
    // }

    // const getBalance = async () => {
    //     if (!ethereum.selectedAddress) {
    //         return;
    //     }
    //     const bal = await provider.getBalance(ethereum.selectedAddress);
    //     console.log("BALAnce", ethers.utils.formatEther(bal));
    // };

    // useEffect(() => {
    //     ethereum.on('chainChanged', chain => {
    //         console.log(chain);
    //         // setChain(chain);
    //     });
    //     ethereum.on('accountsChanged', accounts => {
    //         console.log(accounts);
    //         console.log("Account111=>>", accounts?.[0]);

    //         getBalance();
    //     });
    // }, []);

    // const connect = async () => {
    //     try {
    //         const result = await ethereum.request({ method: 'eth_requestAccounts' });
    //         console.log('RESULT', result?.[0]);
    //         //   setAccount(result?.[0]);
    //         getBalance();
    //     } catch (e) {
    //         console.log('ERROR', e);
    //     }
    // };

    // const exampleRequest = async () => {
    //     try {
    //         const result = await ethereum.request({
    //             method: 'wallet_addEthereumChain',
    //             params: [
    //                 {
    //                     chainId: '0x89',
    //                     chainName: 'Polygon',
    //                     blockExplorerUrls: ['https://polygonscan.com'],
    //                     nativeCurrency: { symbol: 'MATIC', decimals: 18 },
    //                     rpcUrls: ['https://polygon-rpc.com/'],
    //                 },
    //             ],
    //         });
    //         console.log('RESULT', result);
    //         // setResponse(result);
    //     } catch (e) {
    //         console.log('ERROR', e);
    //     }
    // };

    // const sign = async () => {
    //     const msgParams = JSON.stringify({
    //         domain: {
    //             // Defining the chain aka Rinkeby testnet or Ethereum Main Net
    //             chainId: parseInt(ethereum.chainId, 16),
    //             // Give a user friendly name to the specific contract you are signing for.
    //             name: 'Ether Mail',
    //             // If name isn't enough add verifying contract to make sure you are establishing contracts with the proper entity
    //             verifyingContract: '0xCcCCccccCCCCcCCCCCCcCcCccCcCCCcCcccccccC',
    //             // Just let's you know the latest version. Definitely make sure the field name is correct.
    //             version: '1',
    //         },

    //         // Defining the message signing data content.
    //         message: {
    //             /*
    //              - Anything you want. Just a JSON Blob that encodes the data you want to send
    //              - No required fields
    //              - This is DApp Specific
    //              - Be as explicit as possible when building out the message schema.
    //             */
    //             contents: 'Hello, Bob!',
    //             attachedMoneyInEth: 4.2,
    //             from: {
    //                 name: 'Cow',
    //                 wallets: [
    //                     '0xCD2a3d9F938E13CD947Ec05AbC7FE734Df8DD826',
    //                     '0xDeaDbeefdEAdbeefdEadbEEFdeadbeEFdEaDbeeF',
    //                 ],
    //             },
    //             to: [
    //                 {
    //                     name: 'Bob',
    //                     wallets: [
    //                         '0xbBbBBBBbbBBBbbbBbbBbbbbBBbBbbbbBbBbbBBbB',
    //                         '0xB0BdaBea57B0BDABeA57b0bdABEA57b0BDabEa57',
    //                         '0xB0B0b0b0b0b0B000000000000000000000000000',
    //                     ],
    //                 },
    //             ],
    //         },
    //         // Refers to the keys of the *types* object below.
    //         primaryType: 'Mail',
    //         types: {
    //             // TODO: Clarify if EIP712Domain refers to the domain the contract is hosted on
    //             EIP712Domain: [
    //                 { name: 'name', type: 'string' },
    //                 { name: 'version', type: 'string' },
    //                 { name: 'chainId', type: 'uint256' },
    //                 { name: 'verifyingContract', type: 'address' },
    //             ],
    //             // Not an EIP712Domain definition
    //             Group: [
    //                 { name: 'name', type: 'string' },
    //                 { name: 'members', type: 'Person[]' },
    //             ],
    //             // Refer to PrimaryType
    //             Mail: [
    //                 { name: 'from', type: 'Person' },
    //                 { name: 'to', type: 'Person[]' },
    //                 { name: 'contents', type: 'string' },
    //             ],
    //             // Not an EIP712Domain definition
    //             Person: [
    //                 { name: 'name', type: 'string' },
    //                 { name: 'wallets', type: 'address[]' },
    //             ],
    //         },
    //     });

    //     var from = ethereum.selectedAddress;

    //     var params = [from, msgParams];
    //     var method = 'eth_signTypedData_v4';

    //     const resp = await ethereum.request({ method, params });
    //     console.log("RESP", resp);
    // };

    // const sendTransaction = async () => {
    //     const to = '0x0000000000000000000000000000000000000000';
    //     const transactionParameters = {
    //         to, // Required except during contract publications.
    //         from: ethereum.selectedAddress, // must match user's active address.
    //         value: '0x5AF3107A4000', // Only required to send ether to the recipient from the initiating external account.
    //     };

    //     try {
    //         // txHash is a hex string
    //         // As with any RPC call, it may throw an error
    //         const txHash = await ethereum.request({
    //             method: 'eth_sendTransaction',
    //             params: [transactionParameters],
    //         });

    //         console.log("txHash", txHash);
    //     } catch (e) {
    //         console.log(e);
    //     }
    // };

    const userRegisterRequest = async () => {
        setChangebtn(false)
        let data = {
            "walletAddress": global.SelectedAddress,
            "bnbBalance": global.BNBBalance,
            "gspBalance": global.GSPBalance
        }
        let resp = await fetchApi(USER_REGISTER, 2, data)
        setLoading(false)
        console.log("resp userRegisterRequest", resp)
        if (resp && resp.code == 200 && resp.data) {
            global.JWTTOKEN = resp.data.jwtToken
            await AsyncStorage.setItem('token', JSON.stringify(resp.data.jwtToken))
            handleNotification()
            console.log("global.JWTTOKEN", global.JWTTOKEN)
            navigation.navigate('BottomTabRoot')
        } else {
            alert('Somthing went wrong!')
        }
    }

    const getBNBBalanceValue = () => {
        getBNBBalance(callBack => {
            console.log("Login BNB BALANCE", callBack)
            console.log(global.BNBBalance, global.GSPBalance, 'balance')
            if (global.BNBBalance && global.GSPBalance) {
                // navigation.navigate('BottomTabRoot')
                userRegisterRequest()
            }
        })
    }

    const getGSPBalanceRequest = async () => {
        const chainId = await AsyncStorage.getItem('chainId')
        await getGSPBalance(JSON.parse(chainId), callBack => {
            console.log("Login GSP Balance=>>>", callBack)
            console.log(global.BNBBalance, global.GSPBalance, 'balance')
            if (global.BNBBalance && global.GSPBalance) {
                console.log('userRegisterRequest')
                // navigation.navigate('BottomTabRoot')
                userRegisterRequest()
            }
        })
    }

    const walletFunc = async () => {
        if (ready) {
            setWalletBtn(true)
            await AsyncStorage.setItem('click', 'false')
            await AsyncStorage.setItem('chainId', JSON.stringify(chainId))
        }
        // walletConnectRequest()
    }

    const walletConnectRequest = async () => {
        let isChainIdAlready = true
        // if (global.SelectedChainType != chainId) {
        //     console.log("ASDF", isChainIdAlready)
        //     isChainIdAlready = false
        // }
        const chainID = await AsyncStorage.getItem('chainId')
        global.SelectedChainType = chainID
        isEthereumConnect(callBack => {
            // setChangebtn(true)
            // if (!callBack || !isChainIdAlready) {
            if (isChainIdAlready) {
                global.BNBBalance = ''
                global.GSPBalance = ''
                setWalletBtn(false)
                metamaskConnect(JSON.parse(chainID), callback => {
                    setLoading(true)
                    // setChangebtn(false)
                    getGSPBalanceRequest()
                    getBNBBalanceValue()
                    //getConnection()
                    // navigation.navigate('BottomTabRoot')
                })
            } else {
                setLoading(false)
                // setChangebtn(false)
                if (global.BNBBalance && global.GSPBalance) {
                    navigation.navigate('BottomTabRoot')
                }
            }
        })
    }

    const renderTokenEcoSystemItem = ({ item }) => {
        return (
            <View style={{ flexDirection: 'row', marginTop: 10, marginBottom: 10 }}>
                <Image style={{ marginTop: 5, }} source={item.icon} />
                <View style={{ flex: 1, marginStart: 10 }}>
                    <Text style={styles.tokenEcosystemHeadingStyle}>{item.heading}</Text>
                    <Text style={styles.tokenEcosystemContentStyle}>{item.content}</Text>
                </View>
            </View>
        )
    }

    const renderKeyFeatureItem = ({ item, index }) => {
        return (
            <View style={{ borderBottomColor: 'white', borderBottomWidth: 1, paddingVertical: 20, flexDirection: (index % 2 == 0) ? 'row' : 'row-reverse' }}>
                <Text style={[styles.itemNumberTextStyle, { marginEnd: (index % 2 == 0) ? 10 : 0, marginStart: (index % 2 == 0) ? 0 : 10 }]}>{item.id}</Text>
                <Text style={[styles.itemContentTextStyle, { textAlign: (index % 2 == 0) ? 'left' : 'right' }]}>{item.content}</Text>
            </View>
        )
    }

    const renderOurMissionItem = ({ item }) => {
        return (
            <View style={{ flexDirection: 'row', marginTop: 20 }}>
                <Image style={{ marginTop: 5, marginEnd: 10 }} source={Images.ARROW_H} />
                <Text style={[styles.ourMissionItemTextStyle]}>{item.content}</Text>
            </View>
        )
    }

    const renderFAQItem = ({ item, index }) => {
        return (
            <View style={styles.itemFAQContainer}>
                <TouchableOpacity
                    onPress={() => faqShowHide(item, index)}
                    style={styles.itemTouchableView}>
                    <Text style={styles.itemFAQHeadingStyle}>{item.heading}</Text>
                    <Image style={{ transform: [{ rotate: item.isShow ? '180deg' : '0deg' }] }} source={Images.DOWN} />
                </TouchableOpacity>
                {item.isShow ?
                    <Text style={styles.itemFAQContentStyle}>{item.content}</Text>
                    : null
                }
            </View>
        )
    }

    const renderRoadMapItem = ({ item, index }) => {
        return (
            <View style={{ flex: 1 }}>
                <ImageBackground resizeMode="stretch" style={styles.roadmapStyle} source={Images.ROADMAP_S} >
                    <Text style={styles.roadMapTextHeadingStyle}>{item.heading}</Text>
                    <View style={styles.roadmapInnerCardStyle}>
                        <Image style={{ marginBottom: 20 }} source={item.icon} />
                        <View style={styles.roadmapCradStyle}>
                            <Text style={styles.roadmapContentStyle}>{item.c1}</Text>
                            <Text style={styles.roadmapContentStyle}>{item.c2}</Text>
                            <Text style={styles.roadmapContent1Style}>{item.c3}</Text>
                        </View>
                    </View>
                </ImageBackground>
            </View>
        )
    }

    const faqShowHide = (item, index) => {
        const updatedItem = {
            ...item,
            isShow: !item.isShow
        };
        const updatedFaqData = [...faqData];
        updatedFaqData[index] = updatedItem;
        setFaqData(updatedFaqData);
    };

    const renderOurPartenersItem = ({ item, index }) => {
        return (
            <ImageBackground style={{ marginStart: (index % 2 == 0) ? 0 : 10, flex: 1, marginVertical: 10, height: 50, paddingVertical: 10, paddingHorizontal: 10, justifyContent: 'center', alignItems: 'center', }} resizeMode='stretch' source={Images.OUTER_RECT}>
                <Image resizeMode="contain" style={{ flex: 0.75, }} source={item.img} />
            </ImageBackground>
        )
    }

    const ourMediaSupports = ({ item, index }) => {
        return (
            <TouchableOpacity style={{ padding: 5 }}
                onPress={() => Linking.openURL(item.linkUrl)}>
                <Image source={item.img} />
            </TouchableOpacity>
        )
    }

    const selectedNetworkCallBack = async (id, name) => {
        global.SelectedChainType = ''
        setSelectedChainId(id)
        setSelectedChainName(name)
        setNeworkModalVisible(false)
    }

    return (
        <SafeAreaView style={styles.container}>
            <MyStatusBar />
            <ImageBackground style={{ flex: 1 }} source={Images.BG}>
                <View style={styles.headerContainer}>
                    <TouchableOpacity>
                        <Image source={Images.LOGO} />
                    </TouchableOpacity>
                </View>
                <ScrollView >
                    <ImageBackground resizeMode='stretch' source={Images.SHADOW} style={styles.shadowBgStyle}>
                        <Image source={Images.APP_LOGO} />

                        <CustomSelectNetwork visible={networkModalVisible} closeModal={() => setNeworkModalVisible(false)} selectedChainId={chainId} selectedNetworkCallBack={(id, name) => selectedNetworkCallBack(id, name)} />
                        {/* <CustomButton title={chainName}
                            onPress={() => setNeworkModalVisible(true)}
                        /> */}

                        {/* icon={Images.WALLETCONNECT} */}
                        {/* <CustomButton
                            // title={changeBtn ? "Connecting Wallet..." : "Connect Wallet"}
                            title={"Connect Wallet"}
                            onPress={() => walletFunc()}
                        // onPress={()=>connect()}
                        /> */}
                        <CustomButton
                            title={"Marketplace"}
                            onPress={() => navigation.navigate('NFTMarketplace')}
                        />
                        <CustomButton
                            // title={changeBtn ? "Connecting Wallet..." : "Connect Wallet"}
                            title={"Connect Wallet"}
                            onPress={() => navigation.navigate('Signin')}
                        />
                        {/* icon={Images.METAMASK} */}
                        <CustomButton title="Join The Community"
                            onPress={() => Linking.openURL("https://linktr.ee/gamesphere")}
                        // onPress={() => exampleRequest()}
                        />
                        <CustomButton title="Whitepaper"
                            // onPress={() => function1()}
                            onPress={() => Linking.openURL("https://gameshphere.flexsin.org/static/media/GameSphere-whitepaper.61102c7ab1a040f17350.pdf")}
                        //    onPress={() => handleNotification()}
                        />
                    </ImageBackground>

                    <View>
                        <View style={{ marginHorizontal: 20, }}>
                            <Text style={styles.mainHeadingTextStyle}>{`enter the game sphere`}</Text>
                            <Text style={styles.subHeadingTextStyle}>{`Revolutionizing the mass adoption of traditional games to build a truly decentralized Web3.0 gaming ecosystem and adequate funding for new and upcoming gaming projects.`}</Text>
                            <CustomButton title='Learn More' />

                            {/* <View style={{ justifyContent: 'center', borderRadius: 10, marginTop: 30, width: '100%', height: 250, backgroundColor: 'black' }}>
                                <Video
                                    source={{ uri: "https://flexsin.org/HTML/Game-Sphere/game-sphere.mp4" }}
                                    ref={(ref) => {
                                        this.player = ref
                                    }}
                                    paused={isVideoPause}
                                    controls={false}
                                    // onBuffer={this.onBuffer}                
                                    // onError={this.videoError} 
                                    resizeMode={'contain'}
                                    style={{ width: '100%', height: 250, }}
                                />
                                 <TouchableOpacity style={{ position: 'absolute', alignSelf: 'center' }}
                                    onPress={() => setVideoPause(!isVideoPause)}>
                                    <Image source={isVideoPause ? Images.PLAY : Images.PAUSE} />
                                </TouchableOpacity>
                            </View> */}
                            <View style={{ justifyContent: 'center', borderRadius: 10, marginTop: 30, width: '100%', height: 250, backgroundColor: 'black' }}>
                                <VideoPlayer
                                    source={{ uri: "https://flexsin.org/HTML/Game-Sphere/game-sphere.mp4" }}
                                    disableBack
                                    disableFullscreen
                                    disableVolume
                                    paused={true}
                                />
                            </View>
                            <Text style={styles.mainHeadingTextStyle}>{`THE $GSP TOKEN ECOSYSTEM`}</Text>
                            <FlatList
                                data={TOKENECOSYSTEMDATA}
                                initialNumToRender={1}
                                renderItem={(item) => renderTokenEcoSystemItem(item)}
                                keyExtractor={(item, index) => index.toString()}
                                extraData={selectedId}
                                listKey="1.1"
                            // ListEmptyComponent={renderEmptyView}
                            />

                            <Text style={styles.mainHeadingTextStyle}>{`KEY FEATURES`}</Text>
                            <FlatList
                                data={KEYFEATURESDATA}
                                initialNumToRender={1}
                                renderItem={(item) => renderKeyFeatureItem(item)}
                                keyExtractor={(item, index) => index.toString()}
                                extraData={selectedId}
                                listKey="1.2"
                            // ListEmptyComponent={renderEmptyView}
                            />

                            <Text style={styles.gspAmountTransferStyle}>{`Gamers will have the option to earn $GSP while they play and use the platform, unlocking access to games, exclusive drops, and community involvement within our ecosystem of Games. $GSP will be able to seamlessly transfer earnings between games, replacing manual transfer.`}</Text>

                            <Text style={styles.mainHeadingTextStyle}>{`How it works?`}</Text>
                            <Image style={{ alignSelf: 'center' }} source={Images.HOWITWORKS} />

                            <Text style={[styles.mainHeadingTextStyle, { textAlign: 'left' }]}>{`Our mission`}</Text>
                            <Text style={[styles.gspAmountTransferStyle, { textAlign: 'left', marginTop: 10 }]}>{`We strongly believe in true ownership of digital assets in the new era of gaming, where tokenized gaming currencies and blockchain-based games will revolutionize the industry. All players and developers should have the opportunity to earn from their skill in the games, and to be rewarded for contributing to the success of these games.`}</Text>
                            <FlatList
                                data={OURMISSIONDATA}
                                initialNumToRender={1}
                                renderItem={(item) => renderOurMissionItem(item)}
                                keyExtractor={(item, index) => index.toString()}
                                extraData={selectedId}
                                listKey="1.3"
                            // ListEmptyComponent={renderEmptyView}
                            />

                            <Text style={[styles.mainHeadingTextStyle, { textAlign: 'left' }]}>{`about us`}</Text>
                            <Text style={[styles.gspAmountTransferStyle, { textAlign: 'left', marginTop: 10 }]}>{`We are Leveraging the mass adoption of traditional games to build a truly decentralized Web3.0 gaming ecosystem.
                        \n\nGamesphere is the one-stop destination to truly experience the future of gaming. A decentralized skill-based ecosystem, where users can navigate and discover traditional games, forging the future of gameplay in Web 3.0.
                        \n\nGamesphere's core idea revolves around incentivizing gamers, hosts, developers and game management systems for their active participation through challenges, reward pools, contests and NFT integration within its ecosystem of games.`}</Text>
                        </View>
                        <Text style={[styles.mainHeadingTextStyle, { marginBottom: 10 }]}>{`ROADMAP`}</Text>
                        <FlatList
                            showsVerticalScrollIndicator={false}
                            data={ROADMAPDATA}
                            extraData={ROADMAPDATA}
                            renderItem={(item, index) => renderRoadMapItem(item, index)}
                            keyExtractor={(item, index) => index}
                            listKey="1.7"
                        />
                        <View style={{ marginHorizontal: 20 }}>
                            <Text style={[styles.mainHeadingTextStyle, { textAlign: 'left' }]}>{`FAQ`}</Text>
                            <FlatList
                                showsVerticalScrollIndicator={false}
                                data={faqData}
                                extraData={faqData}
                                renderItem={(item, index) => renderFAQItem(item, index)}
                                keyExtractor={(item, index) => index}
                                listKey="1.4"
                            />

                            <Text style={[styles.mainHeadingTextStyle]}>{`OUR PARTNERS`}</Text>
                            <FlatList
                                numColumns={2}
                                showsVerticalScrollIndicator={false}
                                data={OURPARTNERSDATA}
                                // extraData={data}
                                renderItem={(item) => renderOurPartenersItem(item)}
                                keyExtractor={(item, index) => index}
                                listKey="1.5"
                            />
                        </View>
                    </View>

                    <FlatList
                        horizontal
                        data={ourPages}
                        renderItem={(item) => ourMediaSupports(item)}
                        keyExtractor={(item, index) => index.toString()}
                        listKey="1.6"
                        style={{ alignSelf: 'center', marginVertical: 20 }} />
                    {/* <ImageBackground resizeMode='stretch' source={Images.SHADOW} style={styles.shadowAdStyle}>
                        <View style={constantStyle.transparentCardStyle}>
                            <Text style={styles.cardTextStyle}>AD PLACEMENT/news placeholder</Text>
                        </View>
                    </ImageBackground>
                    <ImageBackground resizeMode='stretch' source={Images.SHADOW} style={styles.shadowAdStyle}>
                        <View style={constantStyle.transparentCardStyle}>
                            <Text style={styles.cardTextStyle}>AD PLACEMENT/news placeholder</Text>
                        </View>
                    </ImageBackground> */}
                </ScrollView>
            </ImageBackground>
            <CustomActivityIndicator animating={isLoading} />
            <CustomModal animating={walletBtn} walletConnectRequest={walletConnectRequest} />
        </SafeAreaView>
    )
}

export default Login