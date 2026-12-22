// شاشة 13 و17: معلومات المجموعة والقناة
import React from 'react';
import { View, ScrollView, Switch } from 'react-native';
import { CONTACTS } from '../data';
import { useApp } from '../context';
import AppText from '../components/AppText';
import Avatar from '../components/Avatar';
import Header from '../components/Header';
import Row from '../components/Row';
import PersonRow from '../components/PersonRow';
import Button from '../components/Button';

const Info = ({ id }) => {
  const { chats, setChats, go, back, accent, theme } = useApp();
  const c = chats.find(x => x.id === id);
  const group = c.type === 'group';
  return (
    <>
      <Header title={group ? 'Group Info' : 'Channel Info'} />
      <ScrollView>
        <View style={{ alignItems: 'center', padding: 20 }}><Avatar name={c.name} size={100} /><AppText b s={22}>{c.name}</AppText><AppText c={theme.sub}>{group ? `${c.members.length + 1} members` : `${c.subs} subscribers`}</AppText></View>
        <Row title={c.desc || 'No description'} sub="Description" />
        {group ? <>
          <Button title="Shared Media" onPress={() => go('Media', { id })} />
          <Row title="You" sub="online" left={<Avatar name="You" />} right={<AppText c={accent}>admin</AppText>} />
          {CONTACTS.filter(p => c.members.includes(p.id)).map(p => <PersonRow key={p.id} c={p} />)}
        </> : <>
          <Row title={`t.me/${c.name.toLowerCase().replace(/\s+/g, '_')}`} sub="Public link" />
          <Row title="Notifications" right={<Switch value={!c.muted} onValueChange={v => setChats(cs => cs.map(x => x.id === id ? { ...x, muted: !v } : x))} />} />
          <Button title="Back to Feed" onPress={back} />
        </>}
      </ScrollView>
    </>
  );
};

export default Info;
