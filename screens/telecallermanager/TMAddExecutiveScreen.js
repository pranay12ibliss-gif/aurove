import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
const MM_EXECUTIVES_KEY = 'MM_EXECUTIVES';
import {
  ManagerScreen,
  Card,
  FieldRow,
  ActionTile,
  COLORS,
  styles,
} from './TMCommon';

export default function TMAddExecutiveScreen({ navigation }) {
  const app = useApp();
  const [fullName, setFullName] = useState('Rahul Sharma');
  const [email, setEmail] = useState('rahul.sharma@aurovreality.com');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [createdEmployee, setCreatedEmployee] = useState(null);
  const [error, setError] = useState('');
  

 
const handleCreate = async () => {
  const name = fullName.trim();
  const mail = email.trim();
  const mobile = phone.trim();

  if (!name || !mail || !mobile) {
    setError('Please fill Full Name, Email, and Phone Number.');
    return;
  }

  const result = app.createEmployee?.({
    name,
    email: mail,
    phone: mobile,
    role: 'Telecaller Executive',
    department: 'Telecaller Executive',
    designation: 'Telecaller Executive',
    branch: 'Main Branch',
  });

  const employee = result?.employee || result?.user || null;

  if (!employee) {
    setError('Unable to create employee right now.');
    return;
  }

  const executiveForDropdown = {
    id: employee.employeeId || employee.id,
    employeeId: employee.employeeId || employee.id,
    name: employee.name || name,
    email: employee.email || mail,
    phone: employee.phone || mobile,
    role: 'Telecaller Executive',
    department: 'Telecaller Executive',
    designation: 'Telecaller Executive',
    status: 'Active',
    password: employee.password || '',
    createdAt: new Date().toISOString(),
  };

  const oldData = await AsyncStorage.getItem(MM_EXECUTIVES_KEY);
  const oldExecutives = oldData ? JSON.parse(oldData) : [];

  const withoutDuplicate = oldExecutives.filter(
    item =>
      item.email !== executiveForDropdown.email &&
      item.id !== executiveForDropdown.id &&
      item.employeeId !== executiveForDropdown.employeeId
  );

  const updatedExecutives = [executiveForDropdown, ...withoutDuplicate];

  await AsyncStorage.setItem(MM_EXECUTIVES_KEY, JSON.stringify(updatedExecutives));

  setError('');
  setCreatedEmployee(employee);
};
  return (
    <ManagerScreen
      navigation={navigation}
      title="Add Executive"
      subtitle="Create a team member and auto-generate employee credentials."
      active="Team"
      showBack
    >
      <Card>
        <FormInput icon="person-outline" label="Full Name" value={fullName} setValue={setFullName} />
        <FormInput icon="mail-outline" label="Email" value={email} setValue={setEmail} />
        <FormInput icon="call-outline" label="Phone Number" value={phone} setValue={setPhone} />
        <FieldRow icon="briefcase-outline" label="Role" value="Telecaller Executive" color={COLORS.green} />
      </Card>

      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
          <View style={[styles.smallIcon, { backgroundColor: COLORS.softPurple }]}>
            <Ionicons name="shield-checkmark-outline" size={18} color={COLORS.purple} />
          </View>
          <View>
            <Text style={styles.sectionTitle}>Auto Generated Credentials</Text>
            <Text style={{ color: COLORS.muted, fontWeight: '600' }}>Credentials are generated automatically.</Text>
          </View>
        </View>

        <CredentialRow
          icon="id-card-outline"
          label="Employee ID"
          value={createdEmployee?.employeeId || createdEmployee?.id || 'Will be generated on create'}
        />
        <CredentialRow
          icon="lock-closed-outline"
          label="Temporary Password"
          value={createdEmployee?.password || 'Will be generated on create'}
        />
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Access</Text>
        <Text style={{ color: COLORS.muted, fontWeight: '600', marginBottom: 10 }}>
          Select the modules this executive can access.
        </Text>

        <View style={{ flexDirection: 'row' }}>
          <ActionTile icon="document-text-outline" label="PDF Tasks" bg={COLORS.softRed} color={COLORS.red} />
          <ActionTile icon="cloud-upload-outline" label="Work Submission" bg={COLORS.softBlue} color={COLORS.blue} />
        </View>
        <View style={{ flexDirection: 'row' }}>
          <ActionTile icon="calendar-outline" label="Leave Apply" bg={COLORS.softGreen} color={COLORS.green} />
          <ActionTile icon="warning-outline" label="Issue Raise" bg={COLORS.softOrange} color={COLORS.orange} />
        </View>
      </Card>

      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.primaryButton}
        onPress={handleCreate}
      >
        <Ionicons name="person-add-outline" size={20} color={COLORS.white} />
        <Text style={styles.primaryButtonText}>Create Employee</Text>
      </TouchableOpacity>

      {!!error ? (
        <View
          style={{
            backgroundColor: '#FFE7E5',
            borderColor: '#F4B6B4',
            borderWidth: 1,
            borderRadius: 12,
            padding: 12,
            marginBottom: 14,
          }}
        >
          <Text style={{ color: COLORS.red, fontWeight: '800' }}>{error}</Text>
        </View>
      ) : null}

      {createdEmployee ? (
        <View
          style={{
            backgroundColor: COLORS.white,
            borderColor: '#CBEFD9',
            borderWidth: 1,
            borderRadius: 18,
            padding: 14,
            marginBottom: 14,
            shadowColor: '#0F172A',
            shadowOpacity: 0.04,
            shadowRadius: 10,
            shadowOffset: { width: 0, height: 4 },
            elevation: 2,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
            <View style={[styles.smallIcon, { backgroundColor: COLORS.softGreen }]}>
              <Ionicons name="checkmark-circle" size={18} color={COLORS.green} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: COLORS.navy, fontWeight: '900', fontSize: 15 }}>
                Employee created successfully
              </Text>
              <Text style={{ color: COLORS.muted, fontWeight: '600', fontSize: 12, marginTop: 2 }}>
                Share these credentials for Employee login.
              </Text>
            </View>
          </View>

          <View
            style={{
              backgroundColor: COLORS.softGreen,
              borderRadius: 14,
              padding: 12,
            }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={{ color: COLORS.navy, fontWeight: '800' }}>Employee ID</Text>
              <Text style={{ color: COLORS.green, fontWeight: '900' }}>
                {createdEmployee.employeeId || createdEmployee.id}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: COLORS.navy, fontWeight: '800' }}>Temporary Password</Text>
              <Text style={{ color: COLORS.green, fontWeight: '900' }}>{createdEmployee.password}</Text>
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            style={[
              styles.primaryButton,
              { marginTop: 12, marginBottom: 0, backgroundColor: COLORS.green },
            ]}
            onPress={() =>
              navigation.navigate('MMExecutiveList', {
                highlightEmployeeId: createdEmployee.employeeId || createdEmployee.id,
              })
            }
          >
            <Text style={styles.primaryButtonText}>Go to Executive List</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      <View
        style={{
          backgroundColor: COLORS.softBlue,
          borderColor: '#CDE6FF',
          borderWidth: 1,
          borderRadius: 12,
          padding: 12,
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 14,
        }}
      >
        <Ionicons name="information-circle" size={20} color={COLORS.blue} />
        <Text style={{ color: COLORS.navy, fontWeight: '700', marginLeft: 8, flex: 1 }}>
          After creation, the executive can log in using Employee ID and password from the login screen.
        </Text>
      </View>
    </ManagerScreen>
  );
}

function FormInput({ icon, label, value, setValue }) {
  return (
    <View style={styles.fieldRow}>
      <View style={[styles.smallIcon, { backgroundColor: COLORS.softBlue }]}>
        <Ionicons name={icon} size={18} color={COLORS.blue} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.fieldLabel}>{label}</Text>
        <TextInput
          value={value}
          onChangeText={setValue}
          placeholder={`Enter ${label.toLowerCase()}`}
          placeholderTextColor="#9AA6B8"
          style={{
            height: 42,
            borderWidth: 1,
            borderColor: COLORS.line,
            borderRadius: 11,
            paddingHorizontal: 12,
            color: COLORS.text,
            fontWeight: '700',
          }}
        />
      </View>
    </View>
  );
}

function CredentialRow({ icon, label, value }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderTopWidth: 1, borderTopColor: COLORS.line }}>
      <View style={[styles.smallIcon, { backgroundColor: COLORS.softPurple }]}>
        <Ionicons name={icon} size={18} color={COLORS.purple} />
      </View>
      <Text style={{ flex: 1, color: COLORS.muted, fontWeight: '800' }}>{label}</Text>
      <Text style={{ color: COLORS.navy, fontWeight: '900', fontSize: 15 }}>{value}</Text>
      <Ionicons name="copy-outline" size={20} color={COLORS.purple} style={{ marginLeft: 10 }} />
    </View>
  );
}
