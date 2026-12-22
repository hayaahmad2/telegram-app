// شاشة 3: كود التحقق
import React, { useState } from 'react';
import { View, TextInput, Pressable } from 'react-native';
import { DEMO_CODE } from '../data';
import { useApp } from '../context';
import AppText from '../components/AppText';
import Header from '../components/Header';

const Code = () => {
  const { phone, back, reset, accent, theme } = useApp();
  const [code, setCode] = useState('');
  const change = v => { setCode(v); if (v === DEMO_CODE) reset('Chats'); };
  return (
    <>
      <Header title="Verification" />
      <View style={{ padding: 20, alignItems: 'center' }}>
        <AppText b s={20}>{phone.code} {phone.number}</AppText>
        <Pressable onPress={back}><AppText c={accent}>Edit number</AppText></Pressable>
        <View style={{ flexDirection: 'row', gap: 8, marginVertical: 20 }}>
          {[0, 1, 2, 3, 4].map(i => <View key={i} style={{ width: 46, height: 54, borderWidth: 2, borderRadius: 8, borderColor: i === code.length ? accent : theme.sub, alignItems: 'center', justifyContent: 'center' }}><AppText s={24}>{code[i]}</AppText></View>)}
          <TextInput autoFocus keyboardType="number-pad" maxLength={5} value={code} onChangeText={change} style={{ position: 'absolute', width: '100%', height: 54, opacity: 0.02 }} />
        </View>
        <AppText c={theme.sub}>{code.length === 5 ? 'Wrong code' : `Demo code: ${DEMO_CODE}`}</AppText>
      </View>
    </>
  );
};

export default Code;
