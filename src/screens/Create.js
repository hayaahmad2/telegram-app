// شاشة 15 و18: إنشاء مجموعة أو قناة
import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CONTACTS } from '../data';
import { useApp } from '../context';
import Header from '../components/Header';
import PersonRow from '../components/PersonRow';
import Input from '../components/Input';
import Button from '../components/Button';

const Create = ({ channel }) => {
  const { sel, setSel, setChats, reset, accent } = useApp();
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const create = () => {
    const id = 'c' + Date.now();
    const base = { id, name: name.trim(), desc, msgs: [] };
    setChats(cs => [...cs, channel ? { ...base, type: 'channel', subs: 1 } : { ...base, type: 'group', members: sel }]);
    setSel([]);
    reset('Chats', {}, { n: channel ? 'Channel' : 'Group', p: { id } });
  };
  return (
    <>
      <Header title={channel ? 'New Channel' : 'Group Details'} />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 16 }}>
        <View style={{ alignSelf: 'center', backgroundColor: accent, borderRadius: 50, padding: 28 }}><Ionicons name="camera" size={36} color="#fff" /></View>
        <Input placeholder={channel ? 'Channel name' : 'Group name'} value={name} onChangeText={setName} />
        {channel ? <Input placeholder="Description" value={desc} onChangeText={setDesc} />
          : CONTACTS.filter(c => sel.includes(c.id)).map(c => <PersonRow key={c.id} c={c} />)}
        <Button title={channel ? 'Create Channel' : 'Create'} disabled={!name.trim()} onPress={create} />
      </ScrollView>
    </>
  );
};

export default Create;
