import { StyleSheet, Dimensions } from 'react-native';

import { Colors, Typography } from '../../styles';

const { width, height } = Dimensions.get('screen');

const opacity = 'rgba(0, 0, 0, .64)';
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: Colors.black,
  },
  item: {
    width: width - 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  quantity: {
    fontSize: 12,
    color: '#f2f2f2',
    flex: 0.5,
    paddingRight: 5,
    // textAlign: 'center',
  },
  type: {
    fontSize: 12,
    color: '#f2f2f2f2',
    flex: 1.2,
    // textAlign: 'center',
    textTransform: 'capitalize',
    paddingRight: 5,
  },
  layerTop: {
    flex: 2,
    paddingTop: 20,
    backgroundColor: opacity,
    alignItems: 'center',
    justifyContent: 'center',
  },
  layerCenter: {
    flex: 2,
    flexDirection: 'row',
  },
  layerLeft: {
    flex: 2,
    backgroundColor: opacity,
  },
  focused: {
    flex: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qr: {
    flex: 1,
    resizeMode: 'contain',
  },
  layerRight: {
    flex: 2,
    backgroundColor: opacity,
  },
  layerBottom: {
    flex: 2,
    backgroundColor: opacity,
  },
  title: {
    ...Typography.interMedium,
    textAlign: 'center',
    color: '#fff',
    fontSize: 28,
    lineHeight: 35,
  },
  cartList: {
    height: 155,
    width: width - 35,
  },
  cartListTitle: {
    fontSize: 20,
    lineHeight: 22,
    marginBottom: 5,
    marginTop: 15,
    color: '#fff',
  },
  description: {
    marginBottom: 24,
  },
  subtitle: {
    ...Typography.interMedium,
    color: '#fff',
    width: 311,
    fontSize: 15,
    lineHeight: 28,
    textAlign: 'center',
  },
  buttonWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  button: {
    width: 311,
    height: 64,
    marginBottom: 16,
    backgroundColor: 'transparent',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',

    borderWidth: 2,
    borderColor: '#E4EDF3',
  },
  buttonText: {
    ...Typography.interMedium,
    color: '#fff',
    fontSize: 18,
    lineHeight: 25,
  },
  buttonsContainer: {
    flexDirection: 'row',
    height: 50,
    width: width - 45,
    marginBottom: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },
  buttonConfirm: {
    backgroundColor: Colors.green,
    color: '#fff',
    flex: 1,
    maxWidth: '50%',
    marginLeft: 'auto',
  },
  buttonRetry: {
    backgroundColor: Colors.primaryAccent,
    color: '#fff',
    flex: 1,
    marginRight: 10,
    maxWidth: '50%',
  },
  contentScrollView: {
    flexGrow: 1
  },
  openKeyboardContent: {
    height
  }
});
