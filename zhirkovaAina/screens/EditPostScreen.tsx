import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet, Text } from 'react-native';
import { usePostsStore } from '../store/postsStore';

export default function EditPostScreen({ route, navigation }: any) {
  const id = Number(route.params?.id);
  const post = usePostsStore((s) => s.posts.find((p) => p.id === id));
  const editPost = usePostsStore((s) => s.editPost);

  const [title, setTitle] = useState(post?.title ?? '');
  const [content, setContent] = useState(post?.content ?? '');
  const [busy, setBusy] = useState(false);

  if (!post) {
    return (
      <View style={styles.container}>
        <Text>Пост не найден</Text>
      </View>
    );
  }

  const onSubmit = async () => {
    setBusy(true);
    try {
      await editPost(id, title.trim(), content.trim());
      navigation.goBack();
    } catch (e) {
      Alert.alert('Ошибка', String(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Заголовок"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={[styles.input, styles.textarea]}
        placeholder="Текст"
        multiline
        value={content}
        onChangeText={setContent}
      />
      <Button title={busy ? 'Сохраняем...' : 'Сохранить'} onPress={onSubmit} disabled={busy} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12 },
  textarea: { minHeight: 120, textAlignVertical: 'top' },
});