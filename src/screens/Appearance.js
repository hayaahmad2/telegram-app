// شاشة 20: مظهر المحادثة
import React from 'react';
import { View, Text, Pressable, Switch } from 'react-native';
import { msg } from '../data';
import { useApp } from '../context';
import AppText from '../components/AppText';
import Icon from '../components/Icon';
import Header from '../components/Header';
import Row from '../components/Row';
import Bubble from '../components/Bubble';

const Appearance = () => {
  const { dark, setDark, accent, setAccent, size, setSize, theme } = useApp();
  return (
    <>
      <Header title="Chat Appearance" />
      <View style={{ backgroundColor: theme.chat, paddingVertical: 12 }}>
        <Bubble m={msg('How does it look?', false)} />
        <Bubble m={msg('Looks great!', true)} />
      </View>
      <Row title="Dark theme" right={<Switch value={dark} onValueChange={setDark} />} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', padding: 16 }}>
        {['#517da2', '#2e9e6b', '#8a63d2', '#d9704c'].map(col => <Pressable key={col} onPress={() => setAccent(col)} style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: col, borderWidth: accent === col ? 4 : 0, borderColor: theme.text }} />)}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 30 }}>
        <Icon name="remove-circle" size={36} color={accent} onPress={() => setSize(Math.max(12, size - 2))} />
        <AppText>Text size: {size}</AppText>
        <Icon name="add-circle" size={36} color={accent} onPress={() => setSize(Math.min(24, size + 2))} />
      </View>
    </>
  );
};

export default Appearance;
