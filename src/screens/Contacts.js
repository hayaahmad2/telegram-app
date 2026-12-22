// شاشة 6: جهات الاتصال
import React from 'react';
import { ScrollView } from 'react-native';
import { CONTACTS } from '../data';
import { useApp } from '../context';
import Header from '../components/Header';
import PersonRow from '../components/PersonRow';

const Contacts = () => {
  const { go } = useApp();
  return (<><Header title="Contacts" /><ScrollView>{CONTACTS.map(c => <PersonRow key={c.id} c={c} onPress={() => go('Chat', { id: c.id })} />)}</ScrollView></>);
};

export default Contacts;
