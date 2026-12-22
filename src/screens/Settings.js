// شاشة 19: الإعدادات
import React from 'react';
import { ScrollView } from 'react-native';
import { useApp } from '../context';
import AppText from '../components/AppText';
import Avatar from '../components/Avatar';
import Icon from '../components/Icon';
import Header from '../components/Header';
import Row from '../components/Row';

const Settings = () => {
  const { go, phone, accent } = useApp();
  const Section = ({ t }) => <AppText b c={accent} style={{ padding: 12 }}>{t}</AppText>;
  return (
    <>
      <Header title="Settings" />
      <ScrollView>
        <Row title="Haya" sub="online" left={<Avatar name="Haya" size={64} />} />
        <Section t="Account" />
        <Row title={`${phone.code} ${phone.number}`} sub="Phone number" />
        <Row title="@haya_demo" sub="Username" />
        <Section t="Preferences" />
        <Row title="Chat Appearance" left={<Icon name="color-palette" color={accent} />} onPress={() => go('Appearance')} />
        <Row title="Notifications and Sounds" left={<Icon name="notifications" color={accent} />} />
      </ScrollView>
    </>
  );
};

export default Settings;
