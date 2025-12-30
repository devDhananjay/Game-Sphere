import React from 'react';
import { Text, StyleSheet, Image, View, Dimensions } from 'react-native';
import {
    LineChart,
} from "react-native-chart-kit";
import { Fonts } from '../constants/Fonts';
import Colors from '../constants/colors';

const CustomLineGraph = ({ lineColor, title, val, img }) => {

    return (
        <View>
            <View style={styles.textContainer}>
                <Image source={img} style={styles.imgSize} resizeMode='contain'/>
                <View style={{marginLeft: 10, justifyContent: 'center'}}>
                    <Text style={styles.titleText}>{title}</Text>
                    <Text style={styles.descText}>{val}</Text>
                </View>
            </View>
            <LineChart
                withDots={false}
                data={{
                    labels: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12",],
                    datasets: [
                        {
                            data: [1000, 2000, 3000, 4000, 5000],
                        },
                    ]
                }}
                width={Dimensions.get("window").width - 65} // from react-native
                height={200}
                withVerticalLines={false}
                segments={4}
                chartConfig={{
                    propsForBackgroundLines: {
                        color: 'grey',
                        stroke: 'grey',
                    },
                    decimalPlaces: 0,
                    backgroundGradientFromOpacity: 0,
                    backgroundGradientTo: 0,
                    // backgroundColor: "#e26a00",
                    color: (opacity = 1) => lineColor,
                    labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                    style: {
                        borderRadius: 16,
                        padding: 15
                    }
                }}
                bezier
                style={{
                    marginVertical: 8,
                    borderRadius: 16
                }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    titleText: {
        fontSize: 15,
        color: Colors.white,
        fontFamily: Fonts.MontserratSemiBold,
    },
    descText: {
        fontSize: 15,
        color: Colors.white,
        fontFamily: Fonts.MontserratRegular,
    },
    textContainer: {
        flexDirection: 'row', 
        width:'85%'
    },
    imgSize: {
        width: 45, 
        height: 45
    }
});

export default CustomLineGraph;