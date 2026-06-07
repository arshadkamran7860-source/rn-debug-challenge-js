import { StyleSheet } from 'react-native';
import { scale, verticalScale } from '../../utils/responsive';

export default StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: scale(16),
    marginTop: verticalScale(12),
    marginBottom: verticalScale(8),
    backgroundColor: '#ffffff',
    borderRadius: scale(10),
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  search: {
    flex: 1,
    paddingVertical: verticalScale(12),
    paddingLeft: scale(14),
    paddingRight: scale(40),
    fontSize: 15,
    color: '#0f172a',
  },
  clearButton: {
    position: 'absolute',
    right: scale(12),
    padding: scale(4),
  },
  clearButtonText: {
    fontSize: 16,
    color: '#94a3b8',
    fontWeight: 'bold',
  },
});
