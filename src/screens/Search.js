// شاشة 5: البحث
import React, { useState } from 'react';
import { ScrollView } from 'react-native';
import { useApp, openChat } from '../context';
import AppText from '../components/AppText';
import Avatar from '../components/Avatar';
import Header from '../components/Header';
import Row from '../components/Row';
import Input from '../components/Input';

const Search = () => {
  const { chats, go, accent } = useApp();
  const [q, setQ] = useState('');
  const has = s => s.toLowerCase().includes(q.toLowerCase());
  const found = chats.filter(c => has(c.name));
  const messages = q ? chats.flatMap(c => c.msgs.filter(m => has(m.text)).map(m => ({ c, m }))) : [];
  return (
    <>
      <Header title="Search" />
      <ScrollView keyboardShouldPersistTaps="handled">
        <Input autoFocus placeholder="Search…" value={q} onChangeText={setQ} style={{ marginHorizontal: 12 }} />
        <AppText b c={accent} style={{ padding: 10 }}>Chats</AppText>
        {found.map(c => <Row key={c.id} title={c.name} left={<Avatar name={c.name} />} onPress={() => openChat(go, c)} />)}
        <AppText b c={accent} style={{ padding: 10 }}>Messages</AppText>
        {messages.map(({ c, m }, i) => <Row key={i} title={c.name} sub={m.text} left={<Avatar name={c.name} />} onPress={() => openChat(go, c)} />)}
      </ScrollView>
    </>
  );
};

export default Search;
