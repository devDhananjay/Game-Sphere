import React, { useEffect, useState, useCallback } from 'react';
import { Linking, Alert } from 'react-native';
import { MetaMaskSDK } from '@metamask/sdk';
import { ethers } from 'ethers';
import BackgroundTimer from 'react-native-background-timer';
import contractABI from '../utils/contractABI.json'
import contractICOABI from '../utils/contractICOABI.json'

const sdk = new MetaMaskSDK({
    openDeeplink: link => {
        Linking.openURL(link);
    },
    timer: BackgroundTimer,
    dappMetadata: {
        name: 'GameSphere Dapp',
        url: 'https://data-seed-prebsc-1-s1.binance.org:8545/',
    },
});

const ethereum = sdk.getProvider();

let provider = new ethers.providers.Web3Provider(ethereum);
const signer = provider.getSigner();

let selectedAddressValue = ''

let ready = false;

const MetaMaskConnection = () => {
    // const [response, setResponse] = useState();
    // const [account, setAccount] = useState();
    // const [chain, setChain] = useState();
    // const [balance, setBalance] = useState();
}

const getBNBBalance = async (callBack) => {
    // try {
    //     provider = new ethers.providers.Web3Provider(ethereum);
    //     if (isConnected()) {
    //         console.log("address", 'connecting', ethereum.selectedAddress)
    //         // if (!ethereum.selectedAddress) {
    //         //     return;
    //         // }
    //         // sleep(7000).then(async () => {
    //         let bal = await provider.getBalance(ethereum.selectedAddress ? ethereum.selectedAddress : selectedAddressValue);
    //         console.log("bal1=======>", bal)
    //         bal = ethers.utils.formatEther(bal)
    //         console.log("bal2=======>", bal)
    //         // setBalance(ethers.utils.formatEther(bal));
    //         global.BNBBalance = bal
    //         console.log("bal 45", bal.toString())
    //         callBack(bal)
    //         // })
    //     }
    // } catch (e) {
    //     console.log('ERROR3==>', e);
    //     callBack(null)
    // }
};

const functionReady = () => {
    sdk.init().then(() => {
        ready = true;
    });
}

const isEthereumConnect = async (callback) => {
    // callback(ethereum.isConnected())
}

const getSelectedAccountsId = async (callback) => {
    // if (isConnected()) {
    //     // const result = await ethereum.request({ method: 'eth_accounts' })
    //     let result = ethereum.selectedAddress ? ethereum.selectedAddress : selectedAddressValue
    //     console.log("DDDD", result)
    //     callback(result)
    // }
}

const metamaskConnect = async (chainType, callBack) => {
    let chainIdStr = ''
    let addParams = {}
    if (chainType == "1") {
        chainIdStr = '0x61'
        addParams = {
            chainId: '0x61',
            chainName: 'Binance Smart Chain Testnet',
            blockExplorerUrls: ['https://testnet.bscscan.com/'],
            nativeCurrency: { symbol: 'tBNB', decimals: 18 },
            rpcUrls: ['https://data-seed-prebsc-1-s1.binance.org:8545/'],
        }
    } else if (chainType == "2") {
        chainIdStr = '0x13881'
        addParams = {
            chainId: '0x13881',
            chainName: 'Polygon Mumbai',
            blockExplorerUrls: ['https://mumbai.polygonscan.com/'],
            nativeCurrency: { symbol: 'MATIC', decimals: 18 },
            rpcUrls: ['https://rpc-mumbai.maticvigil.com']//['https://matic-mumbai.chainstacklabs.com/'],
        }
    }
    try {
        // if (!ethereum.isConnected()) {
        const result = await ethereum.request({ method: 'eth_requestAccounts' });
        console.log("result", result)
        console.log("ethereum.chainId", ethereum.chainId)
        // if ((chainType == "1" && ethereum.chainId != '0x61') || (chainType == "2" && ethereum.chainId != '0x13881')) {
        try {
            console.log("switchError.code 2567888")
            const wallet_switchEthereumChain = await ethereum.request({
                method: 'wallet_switchEthereumChain',
                params: [{ chainId: chainIdStr }],
            });
            global.SelectedAddress = ethereum.selectedAddress
            selectedAddressValue = ethereum.selectedAddress
            console.log("ethereum.selectedAddress", ethereum.selectedAddress)
            callBack(result?.[0]);
            console.log("wallet_switchEthereumChain try", wallet_switchEthereumChain)
        } catch (switchError) {
            // This error code indicates that the chain has not been added to MetaMask.
            console.log("switchError.code", switchError)
            if (switchError.data != null
                && switchError.data.originalError != null
                && switchError.data.originalError.code === 4902) {
                try {
                    const wallet_addEthereumChain = await ethereum.request({
                        method: 'wallet_addEthereumChain',
                        params: [addParams,],
                    });
                    global.SelectedAddress = ethereum.selectedAddress
                    selectedAddressValue = ethereum.selectedAddress
                    console.log("ethereum.selectedAddress 123", ethereum.selectedAddress)
                    callBack(result?.[0]);
                    console.log("wallet_addEthereumChain catch if", wallet_addEthereumChain)
                } catch (addError) {
                    console.log("addError", addError)
                    // handle "add" error
                }
            }
            // handle other "switch" errors
        }
        // } else {
        //     console.log('RESULT', result?.[0]);
        //     global.SelectedAddress = ethereum.selectedAddress
        //     selectedAddressValue = ethereum.selectedAddress
        //     callBack(result?.[0]);
        // }
        // getBalance();
        // } else {
        //     alert("Wallet connected")
        // }

    } catch (e) {
        console.log('ERROR1==>', e);
    }
};


const exampleRequest = async () => {
    try {
        const result = await ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [
                {
                    chainId: '0x89', //0x61
                    chainName: 'Polygon',
                    blockExplorerUrls: ['https://polygonscan.com'],
                    nativeCurrency: { symbol: 'MATIC', decimals: 18 },
                    rpcUrls: ['https://polygon-rpc.com/'],
                },
            ],
        });
        console.log('RESULT', result);
        // setResponse(result);
    } catch (e) {
        console.log('ERROR2==>', e);
    }
};

const sign = async () => {
    const msgParams = JSON.stringify({
        domain: {
            // Defining the chain aka Rinkeby testnet or Ethereum Main Net
            chainId: parseInt(ethereum.chainId, 16),
            // Give a user friendly name to the specific contract you are signing for.
            name: 'Ether Mail',
            // If name isn't enough add verifying contract to make sure you are establishing contracts with the proper entity
            verifyingContract: '0xCcCCccccCCCCcCCCCCCcCcCccCcCCCcCcccccccC',
            // Just let's you know the latest version. Definitely make sure the field name is correct.
            version: '1',
        },

        // Defining the message signing data content.
        message: {
            /*
             - Anything you want. Just a JSON Blob that encodes the data you want to send
             - No required fields
             - This is DApp Specific
             - Be as explicit as possible when building out the message schema.
            */
            contents: 'Hello, Bob!',
            attachedMoneyInEth: 4.2,
            from: {
                name: 'Cow',
                wallets: [
                    '0xCD2a3d9F938E13CD947Ec05AbC7FE734Df8DD826',
                    '0xDeaDbeefdEAdbeefdEadbEEFdeadbeEFdEaDbeeF',
                ],
            },
            to: [
                {
                    name: 'Bob',
                    wallets: [
                        '0xbBbBBBBbbBBBbbbBbbBbbbbBBbBbbbbBbBbbBBbB',
                        '0xB0BdaBea57B0BDABeA57b0bdABEA57b0BDabEa57',
                        '0xB0B0b0b0b0b0B000000000000000000000000000',
                    ],
                },
            ],
        },
        // Refers to the keys of the *types* object below.
        primaryType: 'Mail',
        types: {
            // TODO: Clarify if EIP712Domain refers to the domain the contract is hosted on
            EIP712Domain: [
                { name: 'name', type: 'string' },
                { name: 'version', type: 'string' },
                { name: 'chainId', type: 'uint256' },
                { name: 'verifyingContract', type: 'address' },
            ],
            // Not an EIP712Domain definition
            Group: [
                { name: 'name', type: 'string' },
                { name: 'members', type: 'Person[]' },
            ],
            // Refer to PrimaryType
            Mail: [
                { name: 'from', type: 'Person' },
                { name: 'to', type: 'Person[]' },
                { name: 'contents', type: 'string' },
            ],
            // Not an EIP712Domain definition
            Person: [
                { name: 'name', type: 'string' },
                { name: 'wallets', type: 'address[]' },
            ],
        },
    });

    var from = ethereum.selectedAddress;

    var params = [from, msgParams];
    var method = 'eth_signTypedData_v4';

    const resp = await ethereum.request({ method, params });
    // setResponse(resp);
    console.log("RESP", resp)
};

const sendTransaction = async () => {
    const to = '0x0000000000000000000000000000000000000000';
    const transactionParameters = {
        to, // Required except during contract publications.
        from: ethereum.selectedAddress, // must match user's active address.
        value: '0x5AF3107A4000', // Only required to send ether to the recipient from the initiating external account.
    };

    try {
        // txHash is a hex string
        // As with any RPC call, it may throw an error
        const txHash = await ethereum.request({
            method: 'eth_sendTransaction',
            params: [transactionParameters],
        });

        // setResponse(txHash);
    } catch (e) {
        console.log(e);
    }
};

const getGSPBalance = async (chainType, callBack) => {
    provider = new ethers.providers.Web3Provider(ethereum);
    let contractType = ''
    if (chainType == "1") {
        contractType = "0x4E01324a87F5cd38c03D3a349aeB0cA58aB4f3e8"
    } else if (chainType == "2") {
        contractType = "0x6b8B36433a392207C798474d3E2C0c761E33a63F"
    }
    try {
        // const signer = provider.getSigner();
        const tokenContract = new ethers.Contract(contractType, contractABI, provider);
        let gspBalance = await tokenContract.balanceOf(ethereum.selectedAddress ? ethereum.selectedAddress : selectedAddressValue)
        console.log("getGSPBalance", gspBalance)
        gspBalance = ethers.utils.formatEther(gspBalance)
        global.GSPBalance = gspBalance
        callBack(gspBalance)
    } catch (e) {
        console.log(e);
    }
}

const getTokenRate = async (chainType, callBack) => {
    let contractType = ''
    if (chainType == "1") {
        contractType = "0x4517cF516F07E97574de4BD9315D4DF0caacba39"
    } else if (chainType == "2") {
        contractType = "0x16B2E69782e3E01ceC62B5D6dB2ebaE8124ad7f5"
    }
    try {
        const tokenContract = new ethers.Contract(contractType, contractICOABI, provider);
        let tokenRate = await tokenContract.getTokenPrice()
        console.log("tokenRate", tokenRate.toString())
        tokenRate = 1 / Number(tokenRate.toString()) //ethers.utils.formatEther(tokenRate)
        global.TokenRate = tokenRate
        callBack(tokenRate)
    } catch (e) {
        console.log(e);
    }
}

const buyGSPToken = async (chainType, options, callBack) => {
    let contractType = ''
    if (chainType == "1") {
        contractType = "0x4517cF516F07E97574de4BD9315D4DF0caacba39"
    } else if (chainType == "2") {
        contractType = "0x16B2E69782e3E01ceC62B5D6dB2ebaE8124ad7f5"
    }
    console.log("contractType", contractType)
    console.log("contractICOABI", contractICOABI)
    try {
        console.log("options=>>", options, provider.getSigner())
        // const signer = provider.getSigner();
        const tokenContract = new ethers.Contract(contractType, contractICOABI, signer);
        let tokens = await tokenContract.buyTokens(options)
        console.log("tokens=>>", tokens)
        callBack(tokens)
    } catch (e) {
        console.log("butGSPToken", e);
        callBack(e)
    }
}

// const isConnected = () => {
//     if (ethereum.isConnected()) {
//         return true
//     } else {
//         Alert.alert(
//             'GameSphere',
//             'MetaMask connection lost reconnect it.',
//             [
//                 {
//                     text: 'OK',
//                     onPress: () => metamaskConnect()
//                 }
//             ]
//         );
//         return false
//     }
// }

export {
    MetaMaskConnection, isEthereumConnect, getBNBBalance, metamaskConnect,
    getSelectedAccountsId, getGSPBalance, getTokenRate, buyGSPToken, functionReady, ready
}