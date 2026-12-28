import React from 'react';
import { View, Text, Button, Alert, StyleSheet } from 'react-native';
import { usePostsStore } from '../store/postsStore';

export default function PostViewScreen({ route, navigation }: any) {
  const id = Number(route.params?.id);

  const post = usePostsStore((s) => s.posts.find((p) => p.id === id));
  const removePost = usePostsStore((s) => s.removePost);

  if (!post) {
    return (
      <View style={styles.center}>
        <Text>Пост не найден</Text>
      </View>
    );
  }

  const onDelete = async () => {
    try {
      await removePost(id);
      navigation.goBack();
    } catch (e) {
      Alert.alert('Ошибка', String(e));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.content}>{post.content}</Text>
      <View style={styles.actions}>
        <Button title="Редактировать" onPress={() => navigation.navigate('EditPost', { id })} />
        <Button title="Удалить" color="red" onPress={onDelete} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  content: { fontSize: 16, marginBottom: 24 },
  actions: { gap: 8 },
});