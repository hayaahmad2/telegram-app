// شاشة 14: اختيار الأعضاء
import React, { useState } from 'react';
import { ScrollView } from 'react-native';
import { CONTACTS } from '../data';
import { useApp } from '../context';
import Icon from '../components/Icon';
import Header from '../components/Header';
import PersonRow from '../components/PersonRow';
import Input from '../components/Input';
import Button from '../components/Button';

const Select = () => {
  const { go, theme, accent, sel, setSel } = useApp();
  const [q, setQ] = useState('');
  const toggle = id => setSel(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  return (
    <>
      <Header title="New Group" sub={`${sel.length} selected`} />
      <Input placeholder="Search contacts" value={q} onChangeText={setQ} style={{ marginHorizontal: 12 }} />
      <ScrollView keyboardShouldPersistTaps="handled">
        {CONTACTS.filter(c => c.name.toLowerCase().includes(q.toLowerCase())).map(c => <PersonRow key={c.id} c={c} onPress={() => toggle(c.id)} right={<Icon name={sel.includes(c.id) ? 'checkmark-circle' : 'ellipse-outline'} color={sel.includes(c.id) ? accent : theme.sub} onPress={() => toggle(c.id)} />} />)}
      </ScrollView>
      <Button title="Next" disabled={!sel.length} onPress={() => go('Details')} />
    </>
  );
};

export default Select;
