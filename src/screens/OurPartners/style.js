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
        fontFamily: Fonts.MontserratSemiBold,
        textTransform: 'uppercase'
    },
})
export default styles;