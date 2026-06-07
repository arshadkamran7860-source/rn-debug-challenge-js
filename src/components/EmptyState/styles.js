import { StyleSheet } from 'react-native';
import { scale } from '../../utils/responsive';

export default StyleSheet.create({
  container: {
    padding: scale(24),
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#64748b',
    fontSize: 15, // Will be scaled inside CustomText
  },
});
