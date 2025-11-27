import * as Colors from './colors';
import * as Typography from './typography';
import * as Spaces from './spaces';
import {Dimensions, Platform} from 'react-native';

export * from './common';

const { width, height } = Dimensions.get('window');

export { Colors, Typography, Spaces };

export const containerWidth = {
  width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
};

export const errorMessage = {
  ...Typography.interMedium,
  fontSize: 14,
  lineHeight: 16,
  color: Colors.red,
};
