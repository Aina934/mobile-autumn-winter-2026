import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useAuthStore } from '../store/authStore';
import { usePostsStore } from '../store/postsStore';

export default function ProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const onLogout = () => {
    logout();
    usePostsStore.setState({ posts: [], error: null, loading: false });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.hello}>Привет, {user?.email ?? 'гость'}</Text>
      <Button title="Выйти" color="red" onPress={onLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center', gap: 16 },
  hello: { fontSize: 18, textAlign: 'center' },
});