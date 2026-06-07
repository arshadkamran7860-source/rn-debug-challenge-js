import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { moderateScale } from '../../utils/responsive';

export default function CustomText({ style, children, ...props }) {
  const scaleStyle = (styleObj) => {
    if (!styleObj) return styleObj;
    
    const newStyle = { ...styleObj };
    if (typeof newStyle.fontSize === 'number') {
      newStyle.fontSize = moderateScale(newStyle.fontSize);
    }
    if (typeof newStyle.lineHeight === 'number') {
      newStyle.lineHeight = moderateScale(newStyle.lineHeight);
    }
    if (typeof newStyle.letterSpacing === 'number') {
      newStyle.letterSpacing = moderateScale(newStyle.letterSpacing);
    }
    return newStyle;
  };

  const getScaledStyle = () => {
    if (!style) return styles.defaultText;
    
    if (Array.isArray(style)) {
      return [styles.defaultText, ...style.map(s => typeof s === 'object' ? scaleStyle(s) : s)];
    }
    
    if (typeof style === 'object') {
      return [styles.defaultText, scaleStyle(style)];
    }
    
    return [styles.defaultText, style];
  };

  return (
    <Text style={getScaledStyle()} {...props}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  defaultText: {
    fontSize: moderateScale(14),
    color: '#334155', // Slate-700 default text color
  },
});
