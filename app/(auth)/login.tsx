import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { router } from 'expo-router';
import { useApp } from '../context/AppContext';
import { MOCK_USERS } from '../data/events';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setUser } = useApp();

  const handleLogin = () => {
    const user = MOCK_USERS.find(u => u.email === email);
    if (user) {
      setUser(user);
      router.replace('/(tabs)/events');
    } else {
      Alert.alert('Error', 'Invalid credentials. Try: john@example.com');
    }
  };

  const handleDemoLogin = (role: 'attendee' | 'organizer') => {
    const user = MOCK_USERS.find(u => u.role === role);
    if (user) {
      setUser(user);
      router.replace('/(tabs)/events');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>📅 EventDrop</Text>
        <Text style={styles.subtitle}>Your Event Discovery App</Text>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.title}>Welcome Back</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#999"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.secondaryButton]} 
          onPress={() => router.push('/(auth)/register')}
        >
          <Text style={[styles.buttonText, styles.secondaryButtonText]}>Create Account</Text>
        </TouchableOpacity>

        <Text style={styles.dividerText}>Demo Accounts</Text>

        <View style={styles.demoButtons}>
          <TouchableOpacity 
            style={[styles.demoButton, styles.attendeeButton]} 
            onPress={() => handleDemoLogin('attendee')}
          >
            <Text style={styles.demoButtonText}>Attendee Demo</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.demoButton, styles.organizerButton]} 
            onPress={() => handleDemoLogin('organizer')}
          >
            <Text style={styles.demoButtonText}>Organizer Demo</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 24,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  button: {
    backgroundColor: '#6366f1',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#6366f1',
  },
  secondaryButtonText: {
    color: '#6366f1',
  },
  dividerText: {
    textAlign: 'center',
    color: '#9ca3af',
    marginVertical: 16,
  },
  demoButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  demoButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  attendeeButton: {
    backgroundColor: '#10b981',
  },
  organizerButton: {
    backgroundColor: '#f59e0b',
  },
  demoButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});
