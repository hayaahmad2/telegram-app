// سطر عام في القوائم
import React from 'react';
import { View, Pressable } from 'react-native';
import { useApp } from '../context';
import AppText from '../components/AppText';

const Row = ({ title, sub, left, right, onPress }) => {
  const { theme } = useApp();
  return (
    <Pressable onPress={onPress} android_ripple={{ color: '#8882' }} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 11, backgroundColor: theme.card }}>
      {left}
      <View style={{ flex: 1 }}>
        <AppText b numberOfLines={1}>{title}</AppText>
        {!!sub && <AppText s={14} c={theme.sub} numberOfLines={1}>{sub}</AppText>}
      </View>
      {right}
    </Pressable>
  );
};

export default Row;
