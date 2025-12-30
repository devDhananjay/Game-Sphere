import { StyleSheet } from "react-native";
import { Fonts } from "../../constants/Fonts";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white'
    },
    bagroundStyle: {
        // flex: 1,
        // paddingHorizontal: 20,
        paddingVertical: 20,
        // paddingBottom: 30
    },
    titleTextStyle: {
        color: 'white',
        fontSize: 30,
        alignSelf: 'center',
        // marginBottom: 15,
        fontFamily: Fonts.MontserratSemiBold
    },
    contentTextStyle: {
        paddingHorizontal: 20,
        textAlign: 'center',
        marginBottom: 20,
        fontSize: 13,
        lineHeight: 20,
        color: 'white',
        fontFamily: Fonts.MontserratRegular
    },
    wrapPagination: {
        flexDirection: "row",
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    dot: {
        height: 3,
        width: 60,
        borderRadius: 100 / 2,
        marginHorizontal: 5,
    },
    itemNumberTextStyle: {
        color: 'white',
        fontSize: 22,
        fontFamily: Fonts.MontserratMedium,
        marginEnd: 10,
        includeFontPadding: false
    },
    itemContentTextStyle: {
        color: 'white',
        fontSize: 14,
        fontFamily: Fonts.MontserratRegular,
        flex: 1
    },
    itemFAQContainer: {
        marginHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: 'white'
    },
    itemTouchableView: {
        paddingVertical: 10,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    itemFAQHeadingStyle: {
        color: 'white',
        fontSize: 13, 
        fontFamily: Fonts.MontserratRegular
    },
    itemFAQContentStyle: {
        marginBottom: 15,
        color: 'white',
        fontSize: 12, 
        fontFamily: Fonts.MontserratRegular
    }
})
export default styles;