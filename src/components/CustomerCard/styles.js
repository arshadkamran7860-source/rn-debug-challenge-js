import { StyleSheet } from 'react-native';
import { scale, verticalScale } from '../../utils/responsive';

export default StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: scale(16),
    marginHorizontal: scale(16),
    marginVertical: verticalScale(6),
    borderRadius: scale(12),
    backgroundColor: '#ffffff',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: scale(8),
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    alignItems: 'center',
  },
  avatar: {
    width: scale(60),
    height: scale(60),
    borderRadius: scale(30),
    backgroundColor: '#f1f5f9',
    borderWidth: 1.5,
    borderColor: '#e2e8f0',
  },
  info: {
    flex: 1,
    marginLeft: scale(14),
    justifyContent: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: verticalScale(4),
  },
  name: {
    fontSize: 16, // Will be scaled inside CustomText
    fontWeight: '600',
    color: '#0f172a',
  },
  company: {
    fontSize: 11, // Will be scaled inside CustomText
    color: '#6366f1',
    fontWeight: '600',
    backgroundColor: '#e0e7ff',
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(2),
    borderRadius: scale(6),
    overflow: 'hidden',
  },
  text: {
    fontSize: 13, // Will be scaled inside CustomText
    color: '#64748b',
    marginTop: verticalScale(1),
  },
  favoriteButton: {
    padding: scale(8),
    marginLeft: scale(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  favorite: {
    fontSize: 24, // Will be scaled inside CustomText
    color: '#94a3b8',
  },
  favoriteActive: {
    color: '#eab308',
  },
});
