import { StyleSheet } from "react-native";
import Colors from "../../constants/colors";
import { Fonts } from "../../constants/Fonts";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white
    },
    bagroundStyle: {
        // flex: 1,
        paddingHorizontal: 20,
        paddingTop: 40,
        // paddingBottom: 30
    },
    titleTextStyle: {
        color: Colors.white,
        fontSize: 30,
        alignSelf: 'center',
        marginBottom: 15,
        fontFamily: Fonts.MontserratSemiBold
    },
    itemTextStyle: {
        fontSize: 11,
        color: Colors.white,
        fontFamily: Fonts.MontserratMedium
    },
    itemCenterTextStyle: {
        fontSize: 13,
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
        color: '#00BDB0',
        fontSize: 14,
        marginEnd: 5,
        fontFamily: Fonts.MontserratRegular
    },
    textInputIconTextContainerStyle: {
        flexDirection: 'row',
        marginHorizontal: 10,
        alignItems: 'center'
    },
    textInputRightTextStyle: {
        color: Colors.white,
        marginStart: 5,
        fontFamily: Fonts.MontserratRegular
    },
    textInputContainerStyle: {
        alignItems: 'center',
        flexDirection: 'row',
        borderColor: Colors.white,
        borderWidth: 0.5,
        borderRadius: 10,
        height: 30,
        paddingLeft: 10
    },
    textInputStyle: {
        flex: 1,
        color: Colors.white,
        fontSize: 14,
        fontFamily: Fonts.MontserratRegular,
        height: 55,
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
    errorMessageStyle: {
        color: Colors.activityIndicatorColor,
        marginTop: 10,
        fontSize: 12,
        fontFamily: Fonts.MontserratRegular
    },
    gspAmountStyle: {
        width: '100%',
        color: Colors.white,
        marginBottom: 10,
        fontSize: 12,
        fontFamily: Fonts.MontserratRegular
    }
})
export default styles;