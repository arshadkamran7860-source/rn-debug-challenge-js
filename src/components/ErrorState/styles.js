import { StyleSheet } from 'react-native';
import { scale, verticalScale } from '../../utils/responsive';

export default StyleSheet.create({
  container: {
    padding: scale(24),
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: '700',
    fontSize: 18,
    color: '#0f172a',
    marginBottom: verticalScale(8),
  },
  message: {
    color: '#64748b',
    fontSize: 14,
    marginBottom: verticalScale(16),
    textAlign: 'center',
  },
  btn: {
    backgroundColor: '#6366f1',
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(10),
    borderRadius: scale(8),
  },
  btnText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
  pressed: {
    opacity: 0.8,
  },
});
