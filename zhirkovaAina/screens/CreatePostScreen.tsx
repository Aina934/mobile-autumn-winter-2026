import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { usePostsStore } from '../store/postsStore';

export default function CreatePostScreen({ navigation }: any) {
  const addPost = usePostsStore((s) => s.addPost);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [busy, setBusy] = useState(false);

  const onSubmit = async () => {
    if (!title.trim()) {
      Alert.alert('Введи заголовок');
      return;
    }
    setBusy(true);
    try {
      await addPost(title.trim(), content.trim());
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
        placeholder="Текст поста"
        multiline
        value={content}
        onChangeText={setContent}
      />
      <Button title={busy ? 'Создаём...' : 'Создать'} onPress={onSubmit} disabled={busy} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12 },
  textarea: { minHeight: 120, textAlignVertical: 'top' },
});