import React, { useEffect } from 'react';
import {
  View, Text, FlatList, Pressable, ActivityIndicator, Button, StyleSheet,
} from 'react-native';
import { usePostsStore } from '../store/postsStore';

export default function PostsListScreen({ navigation }: any) {
  const posts = usePostsStore((s) => s.posts);
  const loading = usePostsStore((s) => s.loading);
  const error = usePostsStore((s) => s.error);
  const fetchPosts = usePostsStore((s) => s.fetchPosts);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  if (error && posts.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Button title="Повторить" onPress={fetchPosts} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(p) => String(p.id)}
        refreshing={loading}
        onRefresh={fetchPosts}
        contentContainerStyle={posts.length === 0 ? { flex: 1 } : undefined}
        ListEmptyComponent={
          loading
            ? <ActivityIndicator style={{ marginTop: 24 }} />
            : <Text style={styles.empty}>Постов пока нет</Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.item}
            onPress={() => navigation.navigate('PostView', { id: item.id })}
          >
            <Text style={styles.itemTitle}>{item.title}</Text>
          </Pressable>
        )}
      />
      <Button title="+ Новый пост" onPress={() => navigation.navigate('CreatePost')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  item: { paddingVertical: 12, borderBottomWidth: 1, borderColor: '#eee' },
  itemTitle: { fontSize: 16 },
  empty: { textAlign: 'center', marginTop: 24, color: '#888' },
  error: { color: 'red' },
});