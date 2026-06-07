import { StyleSheet } from 'react-native';
import { scale, verticalScale } from '../../utils/responsive';

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  listContent: {
    paddingBottom: verticalScale(24),
  },
  footerLoader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: scale(20),
  },
  footerText: {
    marginLeft: scale(8),
    fontSize: 14,
    color: '#64748b',
  },
  footerSpacing: {
    height: verticalScale(20),
  },
});
