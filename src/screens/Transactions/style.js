import { StyleSheet } from "react-native";
import { Fonts } from "../../constants/Fonts";
import Colors from "../../constants/colors";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white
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
    titleTextStyle: {
        color: Colors.white,
        fontSize: 28,
        alignSelf: 'center',
        marginBottom: 15,
        fontFamily: Fonts.AudiowideRegular
    },
    bagroundStyle: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 40,
        paddingBottom: 15
    },
    filterContainer: {
        borderBottomWidth: 1,
        borderBottomColor: Colors.white,
        flexDirection: 'row',
        // justifyContent: 'flex-end'
    },
    dropDownStyle: {
        alignItems: 'center',
        flexDirection: 'row',
        paddingHorizontal: 10,
        paddingVertical: 10
    },
    colorPickerViewStyle: {
        marginHorizontal: 5,
        height: 10,
        width: 10,
        backgroundColor: 'pink',
        borderRadius: 10
    },
    dividerStyle: {
        marginEnd: 5,
        height: 22,
        alignSelf: 'center',
        borderWidth: 0.2,
        borderColor: Colors.white
    },
    filterStyle: {
        paddingHorizontal: 5,
        paddingVertical: 10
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
    modalContainerStyle: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0, 0,0.5)'
    },
    modalViewStyle: {
        width: '80%',
        borderRadius: 10,
        backgroundColor: Colors.white,
        paddingHorizontal: 15,
        paddingVertical: 15
    },
    modalTitleStyle: {
        color: 'gray',
        fontSize: 25,
        fontFamily: Fonts.MontserratRegular,
        textAlign: 'center',
        marginBottom: 20,
        marginTop: 10
    },
    modalButtonStyle: {
        color: Colors.black,
        fontSize: 13,
        fontFamily: Fonts.MontserratRegular
    },
    filterApplyView: {
        backgroundColor: 'red',
        height: 5,
        width: 5,
        borderRadius: 10,
        position: 'absolute',
        marginTop: 10,
        end: 5,
        alignSelf: 'flex-end'
    },
    textInputStyle: {
        flex: 1,
        color: Colors.white,
        fontSize: 14,
        fontFamily: Fonts.MontserratRegular
    },
    modalTextInputStyle: {
        borderBottomColor: 'gray',
        color: Colors.black,
        fontSize: 16,
        fontFamily: Fonts.MontserratRegular
    }
})
export default styles;