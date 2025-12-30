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
    shadowBgStyle: {
        padding: 20,
        // alignItems: 'center'
    }
})
export default styles;
