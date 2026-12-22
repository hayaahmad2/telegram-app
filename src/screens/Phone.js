// شاشة 2: رقم الهاتف
import React, { useState } from 'react';
import { View } from 'react-native';
import { useApp } from '../context';
import AppText from '../components/AppText';
import Icon from '../components/Icon';
import Header from '../components/Header';
import Row from '../components/Row';
import Input from '../components/Input';
import Button from '../components/Button';

const Phone = () => {
  const { go, phone, setPhone, accent } = useApp();
  const countries = [['Palestine', '+970'], ['Jordan', '+962'], ['Egypt', '+20']];
  const [open, setOpen] = useState(false);
  return (
    <>
      <Header title="Your phone number" />
      <View style={{ padding: 20 }}>
        <Row title={phone.country} right={<Icon name="chevron-down" color={accent} onPress={() => setOpen(!open)} />} onPress={() => setOpen(!open)} />
        {open && countries.map(([country, code]) => <Row key={code} title={`${country}  ${code}`} onPress={() => { setPhone({ ...phone, country, code }); setOpen(false); }} />)}
        <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
          <AppText s={18}>{phone.code}</AppText>
          <Input style={{ flex: 1 }} keyboardType="phone-pad" placeholder="599 123 456" value={phone.number} onChangeText={number => setPhone({ ...phone, number })} />
        </View>
        <Button title="Continue" disabled={phone.number.length < 7} onPress={() => go('Code')} />
      </View>
    </>
  );
};

export default Phone;
