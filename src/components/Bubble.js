// فقاعة الرسالة: مكانها ولونها حسب m.out
import React from 'react';
import { View } from 'react-native';
import { useApp } from '../context';
import AppText from '../components/AppText';

const Bubble = ({ m, showName }) => {
  const { theme, accent, size } = useApp();
  return (
   <View style={{ alignSelf: m.out ? 'flex-end' : 'flex-start', maxWidth: '80%', backgroundColor: m.out ? theme.out : theme.card, borderRadius: 14, [m.out ? 'borderBottomEndRadius' : 'borderBottomStartRadius']: 4, padding: 9, marginVertical: 3, marginHorizontal: 8 }}>
  );
};

export default Bubble;
