import React from 'react';
import { TextInput, Pressable, View } from 'react-native';
import CustomText from '../CustomText';
import styles from './styles';

export default function SearchInput({ value, onChangeText, placeholder = "Search...", ...props }) {
  return (
    <View style={styles.searchContainer}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#94a3b8"
        value={value}
        onChangeText={onChangeText}
        style={styles.search}
        clearButtonMode="while-editing"
        {...props}
      />
      {value.length > 0 && (
        <Pressable style={styles.clearButton} onPress={() => onChangeText('')}>
          <CustomText style={styles.clearButtonText}>✕</CustomText>
        </Pressable>
      )}
    </View>
  );
}
