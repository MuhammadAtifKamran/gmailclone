// screens/ProfileScreen.js

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Switch,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const menuItems = [
  { icon: 'notifications', label: 'Notifications', hasArrow: true },
  { icon: 'palette', label: 'Theme', value: 'Light', hasArrow: true },
  { icon: 'swap-horiz', label: 'Default app', hasArrow: true },
  { icon: 'storage', label: 'Data usage', hasArrow: true },
  { icon: 'lock', label: 'Privacy and security', hasArrow: true },
  { icon: 'help', label: 'Help & feedback', hasArrow: true },
  { icon: 'info', label: 'About Gmail', hasArrow: true },
];

const ProfileScreen = () => {
  const [syncEnabled, setSyncEnabled] = React.useState(true);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Account Card */}
        <View style={styles.accountCard}>
          {/* Big Avatar */}
          <View style={styles.bigAvatar}>
            <Text style={styles.bigAvatarText}>A</Text>
          </View>

          <Text style={styles.accountName}>Ali Hassan</Text>
          <Text style={styles.accountEmail}>ali.hassan@gmail.com</Text>

          {/* Google Account Button */}
          <TouchableOpacity style={styles.googleAccountBtn}>
            <Text style={styles.googleAccountBtnText}>Google Account</Text>
          </TouchableOpacity>

          {/* Add/Manage Accounts */}
          <View style={styles.accountActions}>
            <TouchableOpacity style={styles.accountActionBtn}>
              <MaterialIcons name="add" size={18} color="#1A73E8" />
              <Text style={styles.accountActionText}>Add account</Text>
            </TouchableOpacity>
            <View style={styles.separator} />
            <TouchableOpacity style={styles.accountActionBtn}>
              <MaterialIcons name="manage-accounts" size={18} color="#1A73E8" />
              <Text style={styles.accountActionText}>Manage accounts</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* General Settings Title */}
        <Text style={styles.sectionLabel}>General settings</Text>

        {/* Sync Toggle */}
        <View style={styles.syncRow}>
          <View style={styles.syncLeft}>
            <MaterialIcons name="sync" size={22} color="#5F6368" />
            <View style={styles.syncText}>
              <Text style={styles.syncTitle}>Sync Gmail</Text>
              <Text style={styles.syncSub}>
                {syncEnabled ? 'Sync is ON' : 'Sync is OFF'}
              </Text>
            </View>
          </View>
          <Switch
            value={syncEnabled}
            onValueChange={setSyncEnabled}
            trackColor={{ false: '#DADCE0', true: '#A8C7FA' }}
            thumbColor={syncEnabled ? '#1A73E8' : '#FFFFFF'}
          />
        </View>

        {/* Menu Items */}
        {menuItems.map((item, index) => (
          <TouchableOpacity key={index} style={styles.menuItem} activeOpacity={0.7}>
            <MaterialIcons name={item.icon} size={22} color="#5F6368" />
            <Text style={styles.menuLabel}>{item.label}</Text>
            <View style={styles.menuRight}>
              {item.value && (
                <Text style={styles.menuValue}>{item.value}</Text>
              )}
              {item.hasArrow && (
                <MaterialIcons name="chevron-right" size={22} color="#DADCE0" />
              )}
            </View>
          </TouchableOpacity>
        ))}

        {/* Sign Out */}
        <TouchableOpacity style={styles.signOutBtn}>
          <MaterialIcons name="logout" size={20} color="#D93025" />
          <Text style={styles.signOutText}>Sign out</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F8FC',
  },
  header: {
    height: 56,
    justifyContent: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 0.5,
    borderBottomColor: '#E0E0E0',
    elevation: 2,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#202124',
  },
  accountCard: {
    backgroundColor: '#FFFFFF',
    margin: 12,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  bigAvatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#4285F4',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  bigAvatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  accountName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#202124',
    marginBottom: 4,
  },
  accountEmail: {
    fontSize: 14,
    color: '#5F6368',
    marginBottom: 16,
  },
  googleAccountBtn: {
    borderWidth: 1,
    borderColor: '#DADCE0',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginBottom: 16,
  },
  googleAccountBtnText: {
    color: '#1A73E8',
    fontSize: 14,
    fontWeight: '500',
  },
  accountActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accountActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  separator: {
    width: 1,
    height: 18,
    backgroundColor: '#DADCE0',
    marginHorizontal: 16,
  },
  accountActionText: {
    color: '#1A73E8',
    fontSize: 14,
    fontWeight: '500',
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5F6368',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  syncRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 0.3,
    borderBottomColor: '#E0E0E0',
  },
  syncLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  syncText: {
    marginLeft: 16,
  },
  syncTitle: {
    fontSize: 15,
    color: '#202124',
    fontWeight: '500',
  },
  syncSub: {
    fontSize: 13,
    color: '#5F6368',
    marginTop: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 15,
    borderBottomWidth: 0.3,
    borderBottomColor: '#E0E0E0',
    gap: 16,
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    color: '#202124',
    marginLeft: 16,
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  menuValue: {
    fontSize: 13,
    color: '#5F6368',
  },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginTop: 20,
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D93025',
    gap: 8,
  },
  signOutText: {
    color: '#D93025',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default ProfileScreen;