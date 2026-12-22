// سطر جهة اتصال
import React from 'react';
import Avatar from '../components/Avatar';
import Row from '../components/Row';

const PersonRow = ({ c, ...p }) => <Row title={c.name} sub={c.status} left={<Avatar name={c.name} />} {...p} />;

export default PersonRow;
