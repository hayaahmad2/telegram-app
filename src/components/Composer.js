// كتابة الرسالة وإرسالها
import React, { useState } from 'react';
import { View } from 'react-native';
import { now, msg } from '../data';
import { useApp } from '../context';
import Icon from '../components/Icon';
import Input from '../components/Input';

const Composer = ({ id }) => {
  const { setChats, theme, accent } = useApp();
  const [text, setText] = useState('');
  const send = () => {
    if (!text.trim()) return;
    setChats(cs => cs.map(c => c.id === id ? { ...c, msgs: [...c.msgs, msg(text.trim(), true, 'You', now())] } : c));
    setText('');
  };
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12, backgroundColor: theme.card }}>
      <Input value={text} onChangeText={setText} placeholder="Message" style={{ flex: 1, borderBottomWidth: 0 }} />
      <Icon name="send" color={accent} onPress={send} />
    </View>
  );
};

export default Composer;
