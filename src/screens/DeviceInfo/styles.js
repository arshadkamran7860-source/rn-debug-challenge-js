import { StyleSheet } from 'react-native';
import { scale, verticalScale } from '../../utils/responsive';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: scale(20),
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: scale(16),
    padding: scale(24),
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: scale(12),
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  title: {
    fontSize: 22, // Will be scaled inside CustomText
    fontWeight: '700',
    marginBottom: verticalScale(20),
    color: '#0f172a',
    textAlign: 'center',
  },
  loader: { marginVertical: verticalScale(20) },
  infoContainer: { marginVertical: verticalScale(8) },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: verticalScale(14),
    borderBottomWidth: 1,
    borderColor: '#f1f5f9',
  },
  label: {
    fontSize: 15, // Will be scaled inside CustomText
    fontWeight: '500',
    color: '#64748b',
  },
  value: {
    fontSize: 16, // Will be scaled inside CustomText
    fontWeight: '600',
    color: '#0f172a',
  },
  errorContainer: {
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fca5a5',
    padding: scale(12),
    borderRadius: scale(8),
    marginTop: verticalScale(16),
  },
  error: { color: '#dc2626', fontSize: 13, textAlign: 'center' },
  reloadButton: {
    marginTop: verticalScale(24),
    backgroundColor: '#6366f1',
    paddingVertical: verticalScale(14),
    borderRadius: scale(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  reloadButtonText: {
    color: '#ffffff',
    fontSize: 16, // Will be scaled inside CustomText
    fontWeight: '600',
  },
  pressed: { opacity: 0.8 },
});
