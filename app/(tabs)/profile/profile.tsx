import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch, Alert, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useApp } from '../../context/AppContext';
import { MOCK_USERS } from '../../data/events';

export default function ProfileScreen() {
  const { user, setUser, attendanceRequests, approveRequest, declineRequest, deleteEvent, events } = useApp();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Logout', 
        style: 'destructive',
        onPress: () => {
          setUser(null);
          router.replace('/(auth)/login');
        }
      },
    ]);
  };

  const handleSwitchRole = () => {
    if (!user) return;
    const newRole = user.role === 'attendee' ? 'organizer' : 'attendee';
    const newUser = MOCK_USERS.find(u => u.role === newRole);
    if (newUser) {
      setUser(newUser);
      Alert.alert('Role Switched', `You are now logged in as a ${newRole}`);
    }
  };

  const pendingRequests = attendanceRequests.filter(r => r.status === 'pending');
  const myEvents = events.filter(e => e.organizerId === user?.id);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          {user?.avatar ? (
            <Text style={styles.avatarEmoji}>👤</Text>
          ) : (
            <Ionicons name="person" size={48} color="#6366f1" />
          )}
        </View>
        <Text style={styles.userName}>{user?.name || 'Guest'}</Text>
        <View style={[
          styles.roleBadge,
          user?.role === 'organizer' && styles.roleBadgeOrganizer,
        ]}>
          <Text style={styles.roleText}>
            {user?.role === 'organizer' ? '🎪 Organizer' : '🎟️ Attendee'}
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        
        <View style={styles.card}>
          <View style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <Ionicons name="mail-outline" size={20} color="#6366f1" />
              <Text style={styles.menuItemText}>{user?.email}</Text>
            </View>
          </View>

          <View style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <Ionicons name="notifications-outline" size={20} color="#6366f1" />
              <Text style={styles.menuItemText}>Notifications</Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#e5e7eb', true: '#6366f1' }}
              thumbColor="#fff"
            />
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Demo Features</Text>
        
        <View style={styles.card}>
          <View style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <Ionicons name="swap-horizontal-outline" size={20} color="#6366f1" />
              <Text style={styles.menuItemText}>Switch Role</Text>
            </View>
            <TouchableOpacity 
              style={styles.switchRoleButton}
              onPress={handleSwitchRole}
            >
              <Text style={styles.switchRoleText}>
                {user?.role === 'attendee' ? 'Become Organizer' : 'Become Attendee'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {user?.role === 'organizer' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Organizer Dashboard</Text>
          
          <View style={styles.card}>
            <View style={styles.menuItem}>
              <View style={styles.menuItemLeft}>
                <Ionicons name="create-outline" size={20} color="#6366f1" />
                <Text style={styles.menuItemText}>Create Event</Text>
              </View>
              <TouchableOpacity onPress={() => router.push('/modal/create-event')}>
                <Ionicons name="add-circle-outline" size={24} color="#6366f1" />
              </TouchableOpacity>
            </View>

            {pendingRequests.length > 0 && (
              <View style={styles.menuItem}>
                <View style={styles.menuItemLeft}>
                  <Ionicons name="people-outline" size={20} color="#f59e0b" />
                  <Text style={styles.menuItemText}>
                    Pending Requests ({pendingRequests.length})
                  </Text>
                </View>
              </View>
            )}

            <View style={styles.menuItem}>
              <View style={styles.menuItemLeft}>
                <Ionicons name="calendar-outline" size={20} color="#6366f1" />
                <Text style={styles.menuItemText}>My Events ({myEvents.length})</Text>
              </View>
            </View>
          </View>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App Info</Text>
        
        <View style={styles.card}>
          <View style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <Ionicons name="information-circle-outline" size={20} color="#6366f1" />
              <Text style={styles.menuItemText}>Version</Text>
            </View>
            <Text style={styles.menuItemValue}>1.0.0 Demo</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={20} color="#ef4444" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    paddingBottom: 32,
  },
  header: {
    backgroundColor: '#fff',
    padding: 24,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#f0f0ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarEmoji: {
    fontSize: 40,
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 8,
  },
  roleBadge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  roleBadgeOrganizer: {
    backgroundColor: '#fef3c7',
  },
  roleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6366f1',
  },
  section: {
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9ca3af',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemText: {
    fontSize: 16,
    color: '#1f2937',
    marginLeft: 12,
  },
  menuItemValue: {
    fontSize: 14,
    color: '#9ca3af',
  },
  switchRoleButton: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  switchRoleText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginTop: 24,
    padding: 16,
    backgroundColor: '#fee2e2',
    borderRadius: 12,
  },
  logoutText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
