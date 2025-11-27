import React, { Component } from 'react';
import axios from "axios";
import { AsyncStorage } from 'react-native';
import GLOBAL from '../global.js'
import { SafeAreaView, Image, StyleSheet, View, Text, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import 'react-native-gesture-handler';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { MMKV } from 'react-native-mmkv';
import { ThemeProvider } from '@/theme';
import ApplicationNavigator from '@/navigation/Application';
import '@/translations';


export const queryClient = new QueryClient({
  defaultOptions: {
    mutations: {
      retry: false,
    },
    queries: {
      retry: false,
    },
  },
});
export const storage = new MMKV();

function App() {
  return (<GestureHandlerRootView>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider storage={storage}>
        <ApplicationNavigator />
      </ThemeProvider>
    </QueryClientProvider>
  </GestureHandlerRootView>);
}
export default App;
