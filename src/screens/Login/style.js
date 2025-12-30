import { StyleSheet } from "react-native";
import { Fonts } from "../../constants/Fonts";
import Colors from "../../constants/colors";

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
        paddingVertical: 15
    },
    headerRightViewStyle: {
        alignItems: 'center',
        flexDirection: 'row'
    },
    headerRightTextStyle: {
        marginEnd: 5,
        fontSize: 14,
        color: 'white',
        fontFamily: Fonts.MontserratLight
    },
    cardTextStyle: {
        paddingVertical: 30,
        fontSize: 14,
        color: Colors.white,
        alignSelf: 'center',
        fontFamily: Fonts.MontserratLight
    },
    shadowBgStyle: {
        padding: 20,
        alignItems: 'center'
    },
    shadowAdStyle: {
        paddingHorizontal: 20,
        paddingVertical: 20,
        alignItems: 'center'
    },
    mainHeadingTextStyle: {
        marginTop: 30,
        textAlign: 'center',
        color: Colors.white,
        textTransform: 'uppercase',
        fontSize: 30,
        fontFamily: Fonts.AudiowideRegular
    },
    subHeadingTextStyle: {
        marginTop: 10,
        textAlign: 'center',
        color: Colors.white,
        fontSize: 14,
        lineHeight: 23,
        fontFamily: Fonts.MontserratRegular
    },
    tokenEcosystemHeadingStyle: {
        color: Colors.white,
        fontSize: 18,
        textTransform: 'uppercase',
        fontFamily: Fonts.MontserratSemiBold
    },
    tokenEcosystemContentStyle: {
        color: Colors.white,
        fontSize: 13,
        textTransform: 'uppercase',
        fontFamily: Fonts.MontserratRegular
    },
    itemNumberTextStyle: {
        color: Colors.white,
        fontSize: 25,
        fontFamily: Fonts.MontserratMedium,
        includeFontPadding: false
    },
    itemContentTextStyle: {
        color: Colors.white,
        fontSize: 14,
        fontFamily: Fonts.MontserratRegular,
        flex: 1
    },
    gspAmountTransferStyle: {
        marginTop: 30,
        fontSize: 16,
        lineHeight: 23,
        textAlign: 'center',
        color: 'white',
        fontFamily: Fonts.MontserratRegular,
    },
    ourMissionItemTextStyle: {
        fontSize: 16,
        lineHeight: 23,
        color: 'white',
        fontFamily: Fonts.MontserratRegular,
    },
    itemFAQContainer: {
        // marginHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: 'white'
    },
    itemTouchableView: {
        paddingVertical: 10,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    itemFAQHeadingStyle: {
        flex: 1,
        color: 'white',
        fontSize: 13,
        fontFamily: Fonts.MontserratRegular
    },
    itemFAQContentStyle: {
        marginBottom: 15,
        color: 'white',
        fontSize: 12,
        fontFamily: Fonts.MontserratRegular
    },
    roadmapStyle: {
        marginEnd: -20,
        paddingEnd: 10,
        marginStart: 20,
        flex: 1,
    },
    roadMapTextHeadingStyle: {
        fontSize: 20,
        color: 'white',
        marginStart: '15%',
        marginBottom: 5,
        fontFamily: Fonts.MontserratRegular
    },
    roadmapInnerCardStyle: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    roadmapCradStyle: {
        borderRadius: 20,
        marginBottom: 20,
        backgroundColor: '#151329',
        flex: 1,
        marginEnd: 30
    },
    roadmapContentStyle: {
        color: 'white',
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#1E3A49',
        fontFamily: Fonts.MontserratRegular
    },
    roadmapContent1Style: {
        color: 'white',
        paddingVertical: 10,
        paddingHorizontal: 15,
        fontFamily: Fonts.MontserratRegular
    }
})
export default styles;