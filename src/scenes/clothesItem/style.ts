import {StyleSheet} from 'react-native';
import Constants from 'expo-constants';
import {Colors, Typography} from '../../styles';

const {statusBarHeight} = Constants;

export const orderStyle = () => {
    const styles = StyleSheet.create({
        container: {
            flex: 1,
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            flexDirection: 'column',
            backgroundColor: Colors.white,
            paddingTop: statusBarHeight + 10,
        },
        title: {
            ...Typography.interMedium,
            color: Colors.primary,
            fontSize: 16,
            fontWeight: '700',
            lineHeight: 24,
            paddingBottom: 12,
        },
        content: {
            marginHorizontal: 20,
        }
    });

    return {styles};
}
