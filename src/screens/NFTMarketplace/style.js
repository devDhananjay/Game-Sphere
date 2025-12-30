import { StyleSheet } from "react-native";
import Colors from "../../constants/colors";
import { Fonts } from "../../constants/Fonts";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white
    },
    headerContainer: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 15
    },
    bagroundStyle: {
        // flex: 1,
        paddingHorizontal: 20,
        paddingTop: 40,
        paddingBottom: 30
    },
    titleTextStyle: {
        color: Colors.white,
        fontSize: 30,
        alignSelf: 'center',
        marginBottom: 15,
        fontFamily: Fonts.AudiowideRegular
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
        fontSize: 23,
        letterSpacing: 1,
        fontFamily: Fonts.MontserratSemiBold,
        margin: 15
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
        borderRadius: 10
    },
    textInputStyle: {
        flex: 1,
        color: Colors.white,
        fontSize: 14,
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
    },
    cardStyle: {
        backgroundColor: '#222222',
        borderColor: '#767676',
        borderWidth: 1.5,
        borderRadius: 10,
        marginBottom: 20,
        padding: 10
    },
    recentTransTextStyle: {
        color: Colors.white,
        fontSize: 23,
        letterSpacing: 1,
        fontFamily: Fonts.MontserratSemiBold,
        margin: 15
    },
})
export default styles;