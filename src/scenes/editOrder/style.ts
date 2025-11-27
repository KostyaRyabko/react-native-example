import {StyleSheet, Dimensions, useWindowDimensions, Platform} from 'react-native';
import Constants from 'expo-constants';
import { Colors, Typography } from '../../styles';

const { statusBarHeight } = Constants;

export const useStyle = () => {
    const { width, height } = useWindowDimensions();

    const textInputStyles = StyleSheet.create({
        input: {
            marginBottom: 0,
            paddingRight: 12,
            textAlign: 'left',
        },
        wrapper: {
            marginBottom: 16,
        },
    });

    const textareaInputStyles = StyleSheet.create({
        input: {
            height: 100,
            textAlignVertical: 'top',
        },
        wrapper: {},
    });

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            alignItems: 'flex-start',
            flexDirection: 'column',
            backgroundColor: Colors.white,
            paddingVertical: statusBarHeight + 10,
        },
        headerNav: {
            width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 20,
            marginTop: 2,
            marginHorizontal: 20,
        },

        headerBar: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginHorizontal: 20,
            width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
            marginBottom: 20,
        },
        headerTitle: {
            ...Typography.interMedium,
            color: Colors.black,
            fontSize: 20,
            lineHeight: 29,
        },
        formWrapper: {
            justifyContent: 'center',
            alignItems: 'center',
            marginHorizontal: 20,
            width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
            marginTop: 15,
        },
        formInner: {
            width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
        },
    });

    return { textInputStyles, textareaInputStyles, styles }
}
// export const textInputStyles = StyleSheet.create({
//     input: {
//         marginBottom: 0,
//         paddingRight: 12,
//         textAlign: 'left',
//     },
//     wrapper: {
//         marginBottom: 16,
//     },
// });
//
// export const textareaInputStyles = StyleSheet.create({
//     input: {
//         height: 100,
//         textAlignVertical: 'top',
//     },
//     wrapper: {},
// });
//
// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         alignItems: 'flex-start',
//         flexDirection: 'column',
//         backgroundColor: Colors.white,
//         paddingVertical: statusBarHeight + 10,
//     },
//     headerNav: {
//         width: width - 40,
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         marginBottom: 20,
//         marginTop: 2,
//         marginHorizontal: 20,
//     },
//
//     headerBar: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         marginHorizontal: 20,
//         width: width - 40,
//         marginBottom: 20,
//     },
//     headerTitle: {
//         ...Typography.interMedium,
//         color: Colors.black,
//         fontSize: 20,
//         lineHeight: 29,
//     },
//     formWrapper: {
//         justifyContent: 'center',
//         alignItems: 'center',
//         marginHorizontal: 20,
//         width: width - 40,
//         marginTop: 15,
//     },
//     formInner: {
//         width: width - 40,
//     },
// });
//
// export default styles;
