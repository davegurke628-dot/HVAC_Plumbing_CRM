import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ActivityIndicator, FlatList } from 'react-native';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { app } from './lib/firebase';
import { useTechnicianJobs } from './hooks/useFirestore';

// Initialize Auth with persistence for React Native
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleLogin = async () => {
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleLogout = () => {
    signOut(auth);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#EA580C" />
      </View>
    );
  }

  if (!user) {
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.loginBox}>
          <Text style={styles.brand}>HVAC.TECH</Text>
          <Text style={styles.loginTitle}>FIELD LOGIN</Text>

          <Text style={styles.label}>IDENTIFIER</Text>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#666"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />

          <Text style={styles.label}>ACCESS KEY</Text>
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#666"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>INITIALIZED SESSION</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    );
  }

  return <TechnicianDashboard user={user} onLogout={handleLogout} />;
}

function TechnicianDashboard({ user, onLogout }: { user: any, onLogout: () => void }) {
  const { jobs, loading, updateJobStatus } = useTechnicianJobs();

  const handleStatusUpdate = (jobId: string, status: string) => {
    updateJobStatus(jobId, status as any);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#EA580C" />
      </View>
    );
  }

  return (
    <View style={styles.dashboardContainer}>
      <View style={styles.header}>
        <View>
          <Text style={styles.brandSmall}>HVAC.TECH</Text>
          <Text style={styles.techEmail}>{user.email}</Text>
        </View>
        <TouchableOpacity onPress={onLogout} style={styles.logoutSmall}>
          <Text style={styles.logoutSmallText}>EXIT</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.summaryBox}>
        <Text style={styles.summaryLabel}>ACTIVE DISPATCHES</Text>
        <Text style={styles.summaryValue}>{jobs.length}</Text>
      </View>

      <FlatList
        data={jobs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.jobCard}>
            <View style={styles.jobHeader}>
              <Text style={styles.jobType}>{item.jobType}</Text>
              <View style={[styles.badge, { backgroundColor: item.status === 'in_progress' ? '#EA580C' : '#333' }]}>
                <Text style={styles.badgeText}>{item.status}</Text>
              </View>
            </View>

            <Text style={styles.customerName}>{item.customerId}</Text>
            <Text style={styles.jobDate}>{new Date(item.scheduledDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>

            <View style={styles.actionRow}>
              {item.status === 'pending' && (
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => handleStatusUpdate(item.id, 'in_progress')}
                >
                  <Text style={styles.actionButtonText}>START JOB</Text>
                </TouchableOpacity>
              )}
              {item.status === 'in_progress' && (
                <TouchableOpacity
                  style={[styles.actionButton, { backgroundColor: '#fff' }]}
                  onPress={() => handleStatusUpdate(item.id, 'completed')}
                >
                  <Text style={[styles.actionButtonText, { color: '#000' }]}>COMPLETE JOB</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>STATIONARY. WAITING FOR DISPATCH.</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0c10',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  dashboardContainer: {
    flex: 1,
    backgroundColor: '#0a0c10',
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  brandSmall: {
    color: '#58a6ff',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: -1,
  },
  techEmail: {
    color: '#8b949e',
    fontSize: 10,
    textTransform: 'uppercase',
  },
  logoutSmall: {
    borderWidth: 1,
    borderColor: '#30363d',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  logoutSmallText: {
    color: '#f0f6fc',
    fontSize: 10,
    fontWeight: 'bold',
  },
  summaryBox: {
    backgroundColor: '#161b22',
    borderLeftWidth: 10,
    borderLeftColor: '#58a6ff',
    marginHorizontal: 20,
    padding: 24,
    marginBottom: 20,
  },
  summaryLabel: {
    color: '#8b949e',
    fontSize: 10,
    fontWeight: '900',
    marginBottom: 4,
  },
  summaryValue: {
    color: '#f0f6fc',
    fontSize: 48,
    fontWeight: '900',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  jobCard: {
    backgroundColor: '#161b22',
    borderWidth: 1,
    borderColor: '#30363d',
    padding: 20,
    marginBottom: 16,
    borderRadius: 12,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  jobType: {
    color: '#58a6ff',
    fontSize: 10,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 8,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  customerName: {
    color: '#f0f6fc',
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 4,
  },
  jobDate: {
    color: '#8b949e',
    fontSize: 12,
  },
  actionRow: {
    marginTop: 20,
    flexDirection: 'row',
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#58a6ff',
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    color: '#484f58',
    fontSize: 10,
    fontWeight: 'bold',
    fontStyle: 'italic',
  },
  loginBox: {
    width: '100%',
    maxWidth: 400,
  },
  brand: {
    color: '#58a6ff',
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: -2,
  },
  loginTitle: {
    color: '#f0f6fc',
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 40,
    textTransform: 'uppercase',
  },
  label: {
    color: '#58a6ff',
    fontSize: 10,
    fontWeight: '900',
    marginBottom: 5,
  },
  input: {
    backgroundColor: '#0a0c10',
    borderWidth: 2,
    borderColor: '#30363d',
    color: '#fff',
    padding: 15,
    fontSize: 18,
    marginBottom: 20,
    borderRadius: 8,
  },
  button: {
    backgroundColor: '#f0f6fc',
    padding: 20,
    alignItems: 'center',
    marginTop: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: '#0a0c10',
    fontWeight: '900',
    fontSize: 14,
    textTransform: 'uppercase',
  },
  error: {
    color: '#f85149',
    fontSize: 12,
    marginBottom: 10,
  },
});
