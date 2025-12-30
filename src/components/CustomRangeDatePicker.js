import React from 'react';
import { View, StyleSheet, Modal } from 'react-native';
import Colors from '../constants/colors';
import DatepickerRange from 'react-native-range-datepicker';
import moment from 'moment'

const CustomRangeDatePicker = (props) => {
    return (
        <Modal
            transparent={true}
            visible={props.isShowing}>
            <View style={styles.container}>
                {/* <View style={{ backgroundColor: 'white', borderRadius: 50, padding: 30 }}> */}
                <DatepickerRange
                    showReset={true}
                    showClose={true}
                    onClose={() => props.onClose()}
                    // onSelect={(date) => console.log(date)}
                    // initialMonth='YYYYMM'
                    maxMonth={12}
                    initialMonth={moment().subtract(11, 'months').format('YYYYMM')}
                    // startDate={moment(new Date()).format('YYYYMMDD')}
                    // untilDate="26062017"
                    // minDate= '20170626'
                    // maxDate: '',
                    // maxMonth={12}
                    onConfirm={(startDate, untilDate) => {
                        // console.log("++++++++====>", startDate, untilDate)
                        props.onDateSelect(startDate ? new Date(startDate) : '', untilDate ? new Date(untilDate) : startDate ? new Date(startDate) : '')
                    }}
                    buttonColor={Colors.activityIndicatorColor}
                    selectedBackgroundColor={'gray'}
                    showSelectionInfo={false}
                // infoStyle={{ color: 'red', fontSize: 13 }}
                // dayHeaderStyle={{ marginRight: 20, paddingHorizontal: 20, color: 'red', fontSize: 39 }}
                // buttonContainerStyle={{ borderRadius: 20 }}
                />
                {/* </View> */}
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 70,
        marginHorizontal: 30,
        backgroundColor: Colors.opacityColor
    },
});

export default CustomRangeDatePicker;