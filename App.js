import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, Dimensions } from 'react-native';
import { Heart, User, UserCheck, Calendar, Gift, MessageCircle, Music, MapPin, ImageIcon } from 'lucide-react-native';
import { MotiView, AnimatePresence } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import BoyView from './src/components/BoyView';
import GirlView from './src/components/GirlView';

const { width, height } = Dimensions.get('window');

export default function App() {
  const [perspective, setPerspective] = useState('boy');

  const togglePerspective = () => {
    setPerspective(prev => (prev === 'boy' ? 'girl' : 'boy'));
  };

  return (
    <SafeAreaView className={`flex-1 ${perspective === 'boy' ? 'bg-sky-50' : 'bg-rose-50'}`}>
      <StatusBar barStyle="dark-content" />
      
      {/* Floating Hearts Background */}
      <View className="absolute inset-0 opacity-10">
        {[...Array(10)].map((_, i) => (
          <MotiView
            key={i}
            from={{ translateY: height, opacity: 0 }}
            animate={{ translateY: -100, opacity: 1 }}
            transition={{
              loop: true,
              duration: 5000 + Math.random() * 5000,
              delay: i * 1000,
            }}
            style={{ position: 'absolute', left: Math.random() * width }}
          >
            <Heart size={24} color={perspective === 'boy' ? '#7dd3fc' : '#fda4af'} fill={perspective === 'boy' ? '#7dd3fc' : '#fda4af'} />
          </MotiView>
        ))}
      </View>

      <View className="flex-1 px-4">
        {/* Header */}
        <View className="flex-row justify-between items-center py-6">
          <View className="flex-row items-center gap-2">
            <LinearGradient
              colors={perspective === 'boy' ? ['#3b82f6', '#2563eb'] : ['#f43f5e', '#e11d48']}
              className="p-2 rounded-xl"
            >
              <Heart size={20} color="white" fill="white" />
            </LinearGradient>
            <Text className="text-xl font-bold text-slate-800">
              Valentine<Text className={perspective === 'boy' ? 'text-blue-500' : 'text-rose-500'}>Hub</Text>
            </Text>
          </View>

          <TouchableOpacity
            onPress={togglePerspective}
            activeOpacity={0.8}
            className={`px-4 py-2 rounded-full flex-row items-center gap-2 ${
              perspective === 'boy' ? 'bg-blue-500' : 'bg-rose-500'
            }`}
          >
            {perspective === 'boy' ? <User size={16} color="white" /> : <UserCheck size={16} color="white" />}
            <Text className="text-white font-bold text-xs uppercase tracking-wider">
              {perspective === 'boy' ? "Girl Mode" : "Boy Mode"}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            key={perspective}
            className="mb-8"
          >
            <Text className="text-3xl font-black text-slate-900 text-center mb-2">
              {perspective === 'boy' ? "Make Her Smile" : "Your Love Story"}
            </Text>
            <Text className="text-slate-500 text-center px-4">
              {perspective === 'boy' 
                ? "Plan dates, find gifts, and write notes to win her heart."
                : "Cherish memories and read the sweet notes he sends."}
            </Text>
          </MotiView>

          <AnimatePresence exitBeforeEnter>
            {perspective === 'boy' ? (
              <BoyView key="boy" />
            ) : (
              <GirlView key="girl" />
            )}
          </AnimatePresence>
          
          <View className="py-10 items-center">
            <Text className="text-slate-400 font-medium italic">Built with Love for Play Store</Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

import { StatusBar } from 'react-native';
