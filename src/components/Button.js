// زر رئيسي
import React from 'react';
import { Pressable } from 'react-native';
import { useApp } from '../context';
import AppText from '../components/AppText';

const Button = ({ title, onPress, disabled }) => {
  const { accent } = useApp();
  return (
    <Pressable onPress={onPress} disabled={disabled} style={{ backgroundColor: accent, opacity: disabled ? 0.4 : 1, borderRadius: 8, padding: 14, alignItems: 'center', margin: 12 }}>
      <AppText b c="#fff">{title}</AppText>
    </Pressable>
  );
};

export default Button;
