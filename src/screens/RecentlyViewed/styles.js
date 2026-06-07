import { StyleSheet } from 'react-native';
import { verticalScale } from '../../utils/responsive';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  listContent: { paddingVertical: verticalScale(12) },
});
