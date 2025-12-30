import { StyleSheet } from "react-native";
import { Fonts } from "../../constants/Fonts";
import Colors from "../../constants/colors";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white
    },
    textStyle1: {
        color: Colors.white,
        fontSize: 18,
        fontFamily: Fonts.MontserratBold
    },
    textStyle2: {
        marginVertical: 5,
        color: Colors.white,
        fontSize: 30,
        fontFamily: Fonts.MontserratBold
    },
    textStyle3: {
        marginStart: 5,
        color: Colors.white,
        fontSize: 20,
        fontFamily: Fonts.MontserratLight
    },
    viewCoinStyle: {
        // marginBottom: 25,
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 10
    },
    itemTextStyle: {
        fontSize: 11,
        color: Colors.white,
        fontFamily: Fonts.MontserratMedium
    },
    itemCenterTextStyle: {
        fontSize: 15,
        color: Colors.white,
        fontFamily: Fonts.MontserratSemiBold
    },
    itemContainerStyle: {
        marginTop: 15,
        borderBottomColor: Colors.white,
        borderBottomWidth: 1
    },
    itemStatusTextStyle: {
        color: Colors.colorGreen,
        fontSize: 10,
        fontFamily: Fonts.MontserratRegular
    },
    recentTransTextStyle: {
        color: Colors.white,
        fontSize: 14,
        fontFamily: Fonts.MontserratRegular
    },
    seeAllTextStyle: {
        color: Colors.colorGreen,
        fontSize: 14,
        marginEnd: 5,
        fontFamily: Fonts.MontserratRegular
    },
    balancePercent: {
        color: Colors.colorGreen,
        fontSize: 13,
        fontFamily: Fonts.MontserratRegular
    },
    noRecordFoundContainer: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 20
    },
    noRecordFound: {
        color: Colors.white,
        fontSize: 14,
        marginTop: 20,
        fontFamily: Fonts.MontserratRegular
    },
    usdPriceTextStyle: {
        marginBottom: 5,
        color: Colors.white,
        fontSize: 14,
        fontFamily: Fonts.MontserratRegular
    },
    shadowAdStyle: {
        paddingHorizontal: 20,
        paddingVertical: 20,
        alignItems: 'center'
    },
    cardTextStyle: {
        paddingVertical: 30,
        fontSize: 14,
        color: Colors.white,
        alignSelf: 'center',
        fontFamily: Fonts.MontserratLight
    },
})
export default styles;