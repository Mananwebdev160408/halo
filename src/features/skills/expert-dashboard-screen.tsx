import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Plus } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';

export function ExpertDashboardScreen() {
  const { goBack } = useAppContext();

  const skills = [
    { title: 'React & Node.js', rate: 'High Demand', karma: '+15 XP' },
    { title: 'Figma UI/UX', rate: 'Normal Demand', karma: '+10 XP' },
  ];

  return (
    <View className="flex-1 bg-brand-charcoal w-full">
      <ScrollView className="flex-1 px-5 pt-4" contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
        <SafeAreaView edges={['top']} className="mb-6">
          <View className="flex-row justify-between items-center">
            <TouchableOpacity
              onPress={goBack}
              className="w-10 h-10 bg-brand-card border border-brand-border rounded-xl items-center justify-center"
            >
              <ArrowLeft size={18} color="#FFF" />
            </TouchableOpacity>
            <Text className="text-white font-bold text-base">Expert Dashboard</Text>
            <View className="w-10" />
          </View>
        </SafeAreaView>

        <Text className="text-white font-extrabold text-xs uppercase tracking-wider mb-4 text-left">
          Your Shared Expertise
        </Text>

        {skills.map((skill, idx) => (
          <Card key={idx} className="flex-row items-center mb-4 p-4">
            <View className="flex-1 items-start">
              <Text className="text-white font-extrabold text-sm">{skill.title}</Text>
              <Text className="text-zinc-500 text-xs mt-0.5">{skill.rate}</Text>
            </View>
            <Badge label={skill.karma} variant="gold" />
          </Card>
        ))}

        <Button
          label="Share New Skill"
          onPress={() => alert('Skill listing form opened')}
          icon={<Plus size={16} color="#000" />}
          className="mt-6 w-full"
        />
      </ScrollView>
    </View>
  );
}
export default ExpertDashboardScreen;
