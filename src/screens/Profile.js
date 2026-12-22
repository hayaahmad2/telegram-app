// شاشة 9: ملف جهة الاتصال
import React from 'react';
import { View, Switch } from 'react-native';
import { useApp } from '../context';
import AppText from '../components/AppText';
import Avatar from '../components/Avatar';
import Header from '../components/Header';
import Row from '../components/Row';
import Button from '../components/Button';

const Profile = ({ id }) => {
  const { chats, setChats, go, back, theme } = useApp();
  const c = chats.find(x => x.id === id);
  return (
    <>
      <Header title="Profile" />
      <View style={{ alignItems: 'center', padding: 20 }}><Avatar name={c.name} size={110} /><AppText b s={22}>{c.name}</AppText><AppText c={theme.sub}>{c.status}</AppText></View>
      <Row title={`@${c.id}_demo`} sub="Username" />
      <Row title="Notifications" right={<Switch value={!c.muted} onValueChange={v => setChats(cs => cs.map(x => x.id === id ? { ...x, muted: !v } : x))} />} />
      <Button title="Message" onPress={back} />
      <Button title="Shared Media" onPress={() => go('Media', { id })} />
    </>
  );
};

export default Profile;
