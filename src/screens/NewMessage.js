// شاشة 7: رسالة جديدة
import React from 'react';
import { ScrollView } from 'react-native';
import { CONTACTS } from '../data';
import { useApp } from '../context';
import Icon from '../components/Icon';
import Header from '../components/Header';
import Row from '../components/Row';
import PersonRow from '../components/PersonRow';

const NewMessage = () => {
  const { go, accent } = useApp();
  return (
    <>
      <Header title="New Message" />
      <ScrollView>
        <Row title="New Group" left={<Icon name="people" color={accent} />} onPress={() => go('Select')} />
        <Row title="New Channel" left={<Icon name="megaphone" color={accent} />} onPress={() => go('NewChannel')} />
        {CONTACTS.map(c => <PersonRow key={c.id} c={c} onPress={() => go('Chat', { id: c.id })} />)}
      </ScrollView>
    </>
  );
};

export default NewMessage;
