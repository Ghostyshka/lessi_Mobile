import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

type Role = 'doctor' | 'client';

type RoleSwitcherProps = {
  role: Role;
  setRole: (role: Role) => void;
  doctorText: string;
  clientText: string;
};

export default function RoleSwitcher({
  role,
  setRole,
  doctorText,
  clientText,
}: RoleSwitcherProps) {
  return (
    <View style={styles.roleSwitcher}>
      <TouchableOpacity
        style={[styles.roleButton, role === 'doctor' && styles.roleButtonActive]}
        onPress={() => setRole('doctor')}
      >
        <Text
          style={[
            styles.roleButtonText,
            role === 'doctor' && styles.roleButtonTextActive,
          ]}
        >
          {doctorText}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.roleButton, role === 'client' && styles.roleButtonActive]}
        onPress={() => setRole('client')}
      >
        <Text
          style={[
            styles.roleButtonText,
            role === 'client' && styles.roleButtonTextActive,
          ]}
        >
          {clientText}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  roleSwitcher: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  roleButton: {
    backgroundColor: '#e2e8f0',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    flex: 1,
    alignItems: 'center',
  },
  roleButtonActive: {
    backgroundColor: '#14b8a6',
  },
  roleButtonText: {
    color: '#0f172a',
    fontSize: 14,
    fontWeight: '600',
  },
  roleButtonTextActive: {
    color: '#fff',
  },
});
