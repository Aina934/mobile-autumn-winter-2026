import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { useAuthStore } from './store/authStore';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import PostsListScreen from './screens/PostsListScreen';
import PostViewScreen from './screens/PostViewScreen';
import CreatePostScreen from './screens/CreatePostScreen';
import EditPostScreen from './screens/EditPostScreen';
import ProfileScreen from './screens/ProfileScreen';

const AuthStackNav = createNativeStackNavigator();
const PostsStackNav = createNativeStackNavigator();
const TabsNav = createBottomTabNavigator();

function AuthStack() {
  return (
    <AuthStackNav.Navigator>
      <AuthStackNav.Screen name="Login" component={LoginScreen} options={{ title: 'Вход' }} />
      <AuthStackNav.Screen name="Register" component={RegisterScreen} options={{ title: 'Регистрация' }} />
    </AuthStackNav.Navigator>
  );
}

function PostsStack() {
  return (
    <PostsStackNav.Navigator>
      <PostsStackNav.Screen name="PostsList" component={PostsListScreen} options={{ title: 'Посты' }} />
      <PostsStackNav.Screen name="PostView" component={PostViewScreen} options={{ title: 'Пост' }} />
      <PostsStackNav.Screen name="CreatePost" component={CreatePostScreen} options={{ title: 'Новый пост' }} />
      <PostsStackNav.Screen name="EditPost" component={EditPostScreen} options={{ title: 'Редактировать' }} />
    </PostsStackNav.Navigator>
  );
}

function MainTabs() {
  return (
    <TabsNav.Navigator>
      <TabsNav.Screen
        name="Posts"
        component={PostsStack}
        options={{ headerShown: false, title: 'Посты' }}
      />
      <TabsNav.Screen name="Profile" component={ProfileScreen} options={{ title: 'Профиль' }} />
    </TabsNav.Navigator>
  );
}

export default function App() {
  const token = useAuthStore((s) => s.token);
  const hasHydrated = useAuthStore((s) => s.hasHydrated);

  if (!hasHydrated) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {token ? <MainTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}