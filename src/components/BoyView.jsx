import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { Calendar, Gift, MessageCircle, Music, Heart } from 'lucide-react-native';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';

export default function BoyView() {
  const [activeTab, setActiveTab] = useState('planner');

  return (
    <View className="flex-1">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
        <TabButton active={activeTab === 'planner'} onPress={() => setActiveTab('planner')} icon={Calendar} label="Planner" />
        <TabButton active={activeTab === 'gifts'} onPress={() => setActiveTab('gifts')} icon={Gift} label="Gifts" />
        <TabButton active={activeTab === 'notes'} onPress={() => setActiveTab('notes')} icon={MessageCircle} label="Notes" />
        <TabButton active={activeTab === 'music'} onPress={() => setActiveTab('music')} icon={Music} label="Serenade" />
      </ScrollView>

      <MotiView
        from={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        key={activeTab}
        className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 min-h-[400px]"
      >
        {activeTab === 'planner' && <DatePlanner />}
        {activeTab === 'gifts' && <GiftShop />}
        {activeTab === 'notes' && <LoveNotes />}
        {activeTab === 'music' && <MusicSerenade />}
      </MotiView>
    </View>
  );
}

function TabButton({ active, onPress, icon: Icon, label }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`mr-3 px-6 py-3 rounded-2xl flex-row items-center gap-2 ${
        active ? 'bg-blue-500' : 'bg-white'
      }`}
      style={active ? { elevation: 4 } : { borderWeight: 1, borderColor: '#f1f5f9' }}
    >
      <Icon size={18} color={active ? 'white' : '#64748b'} />
      <Text className={`font-bold ${active ? 'text-white' : 'text-slate-500'}`}>{label}</Text>
    </TouchableOpacity>
  );
}

function DatePlanner() {
  const [selections, setSelections] = useState({ vibe: '', activity: '', gift: '' });

  return (
    <View>
      <Text className="text-xl font-bold text-slate-800 mb-4">Plan the Magic</Text>
      
      <OptionGroup label="The Vibe" options={['Cozy Home', 'Fine Dining', 'Outdoor']} selected={selections.vibe} onSelect={(v) => setSelections({...selections, vibe: v})} />
      <OptionGroup label="Activity" options={['Movie Night', 'Stargazing', 'Dinner']} selected={selections.activity} onSelect={(a) => setSelections({...selections, activity: a})} />
      <OptionGroup label="Surprise" options={['Handmade Card', 'Luxury Watch', 'Roses']} selected={selections.gift} onSelect={(g) => setSelections({...selections, gift: g})} />

      {selections.vibe && selections.activity && selections.gift && (
        <LinearGradient colors={['#3b82f6', '#4f46e5']} className="mt-6 p-6 rounded-2xl">
          <Text className="text-white text-center italic text-lg mb-4">
            "A {selections.vibe} with {selections.activity}, topped with {selections.gift}."
          </Text>
          <TouchableOpacity className="bg-white py-3 rounded-xl items-center">
            <Text className="text-blue-600 font-bold uppercase tracking-widest">Lock Plan</Text>
          </TouchableOpacity>
        </LinearGradient>
      )}
    </View>
  );
}

function OptionGroup({ label, options, selected, onSelect }) {
  return (
    <View className="mb-4">
      <Text className="text-xs font-bold text-slate-400 uppercase mb-2">{label}</Text>
      <View className="flex-row flex-wrap gap-2">
        {options.map(o => (
          <TouchableOpacity
            key={o}
            onPress={() => onSelect(o)}
            className={`px-4 py-2 rounded-xl border-2 ${selected === o ? 'border-blue-500 bg-blue-50' : 'border-slate-50'}`}
          >
            <Text className={`font-medium ${selected === o ? 'text-blue-600' : 'text-slate-600'}`}>{o}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function GiftShop() {
  const gifts = [
    { name: 'Red Roses', price: '$49', img: '🌹' },
    { name: 'Chocolate', price: '$29', img: '🍫' },
    { name: 'Teddy', price: '$35', img: '🧸' },
    { name: 'Ring', price: '$999', img: '💍' },
  ];

  return (
    <View>
      <Text className="text-xl font-bold text-slate-800 mb-4">Gift Shop</Text>
      <View className="flex-row flex-wrap justify-between">
        {gifts.map(g => (
          <TouchableOpacity key={g.name} className="w-[48%] bg-slate-50 p-4 rounded-2xl mb-4 items-center">
            <Text className="text-3xl mb-2">{g.img}</Text>
            <Text className="font-bold text-slate-800">{g.name}</Text>
            <Text className="text-blue-500 font-bold mb-2">{g.price}</Text>
            <View className="bg-blue-100 px-3 py-1 rounded-full">
              <Text className="text-blue-600 text-xs font-bold">SELECT</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function LoveNotes() {
  const [note, setNote] = useState('');
  return (
    <View>
      <Text className="text-xl font-bold text-slate-800 mb-4">Write to Her</Text>
      <TextInput
        multiline
        numberOfLines={4}
        value={note}
        onChangeText={setNote}
        placeholder="Type your heart out..."
        className="bg-slate-50 p-4 rounded-2xl text-slate-700 min-h-[120] mb-4"
        textAlignVertical="top"
      />
      <TouchableOpacity className="bg-blue-500 py-4 rounded-2xl items-center shadow-md">
        <Text className="text-white font-bold text-lg">Send Digital Note</Text>
      </TouchableOpacity>
    </View>
  );
}

function MusicSerenade() {
  return (
    <View className="items-center justify-center py-10">
      <Music size={48} color="#3b82f6" />
      <Text className="text-lg font-bold text-slate-800 mt-4">Music Serenade</Text>
      <Text className="text-slate-500 text-center mt-2">Pick a song to play for her remotely.</Text>
      <TouchableOpacity className="mt-6 bg-blue-50 px-8 py-3 rounded-full">
        <Text className="text-blue-600 font-bold">Browse Songs</Text>
      </TouchableOpacity>
    </View>
  );
}
