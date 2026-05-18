import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { ImageIcon, MessageSquareHeart, MapPin, Heart } from 'lucide-react-native';
import { MotiView } from 'moti';

export default function GirlView() {
  const [activeTab, setActiveTab] = useState('gallery');

  return (
    <View className="flex-1">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
        <TabButton active={activeTab === 'gallery'} onPress={() => setActiveTab('gallery')} icon={ImageIcon} label="Gallery" />
        <TabButton active={activeTab === 'letters'} onPress={() => setActiveTab('letters')} icon={MessageSquareHeart} label="Letters" />
        <TabButton active={activeTab === 'dreams'} onPress={() => setActiveTab('dreams')} icon={MapPin} label="Dreams" />
      </ScrollView>

      <MotiView
        from={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        key={activeTab}
        className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 min-h-[400px]"
      >
        {activeTab === 'gallery' && <MemoryWall />}
        {activeTab === 'letters' && <LetterBox />}
        {activeTab === 'dreams' && <DreamBoard />}
      </MotiView>
    </View>
  );
}

function TabButton({ active, onPress, icon: Icon, label }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`mr-3 px-6 py-3 rounded-2xl flex-row items-center gap-2 ${
        active ? 'bg-rose-500' : 'bg-white'
      }`}
      style={active ? { elevation: 4 } : { borderWeight: 1, borderColor: '#f1f5f9' }}
    >
      <Icon size={18} color={active ? 'white' : '#64748b'} />
      <Text className={`font-bold ${active ? 'text-white' : 'text-slate-500'}`}>{label}</Text>
    </TouchableOpacity>
  );
}

function MemoryWall() {
  const memories = [
    { title: 'First Date', date: 'Jan 1, 2025', emoji: '🥂' },
    { title: 'Beach Trip', date: 'July 15, 2025', emoji: '🏖️' },
    { title: 'New Year', date: 'Jan 1, 2026', emoji: '🎇' },
    { title: 'Movie Night', date: 'Oct 12, 2025', emoji: '🎬' },
  ];

  return (
    <View>
      <Text className="text-xl font-bold text-slate-800 mb-4">Our Memories</Text>
      <View className="flex-row flex-wrap justify-between">
        {memories.map((m, i) => (
          <MotiView 
            key={i}
            from={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 100 }}
            className="w-[48%] aspect-square bg-rose-50 rounded-3xl items-center justify-center mb-4 border-2 border-dashed border-rose-100"
          >
            <Text className="text-4xl mb-2">{m.emoji}</Text>
            <Text className="font-bold text-slate-800 text-xs">{m.title}</Text>
            <Text className="text-rose-400 text-[10px]">{m.date}</Text>
          </MotiView>
        ))}
      </View>
    </View>
  );
}

function LetterBox() {
  const letters = [
    { from: 'Him', text: 'Thinking of you every second. Happy Valentine\'s!', date: '2 mins ago' },
    { from: 'Him', text: 'You look beautiful today.', date: '1 hour ago' },
  ];

  return (
    <View>
      <Text className="text-xl font-bold text-slate-800 mb-4">Letter Box</Text>
      {letters.map((l, i) => (
        <View key={i} className="p-4 bg-rose-50 rounded-2xl mb-4 border border-rose-100">
          <View className="flex-row justify-between mb-2">
            <Text className="text-[10px] font-bold text-rose-400 uppercase">From: {l.from}</Text>
            <Text className="text-[10px] text-slate-400">{l.date}</Text>
          </View>
          <Text className="text-slate-700 italic">"{l.text}"</Text>
          <View className="flex-row justify-between items-center mt-3">
            <TouchableOpacity><Text className="text-xs font-bold text-rose-500">Reply 💋</Text></TouchableOpacity>
            <Heart size={16} color="#f43f5e" fill="#f43f5e" />
          </View>
        </View>
      ))}
    </View>
  );
}

function DreamBoard() {
  const destinations = ['Paris', 'Santorini', 'Maldives', 'Kyoto'];
  return (
    <View>
      <Text className="text-xl font-bold text-slate-800 mb-4">Dream Board</Text>
      <View className="flex-row flex-wrap gap-2">
        {destinations.map(d => (
          <View key={d} className="bg-white border-2 border-rose-50 px-4 py-3 rounded-2xl flex-row items-center gap-2">
            <MapPin size={16} color="#f43f5e" />
            <Text className="font-bold text-slate-700">{d}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
