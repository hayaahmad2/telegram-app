// نص بيتغير لونه حسب الثيم
import React from 'react';
import { Text } from 'react-native';
import { useApp } from '../context';

const AppText = ({ s = 16, b, c, style, ...p }) => {
  const { theme } = useApp();
  return <Text {...p} style={[{ fontSize: s, color: c || theme.text, fontWeight: b ? '600' : '400' }, style]} />;
};

export default AppText;
