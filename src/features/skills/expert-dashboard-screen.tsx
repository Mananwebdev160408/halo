import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Plus, X, Award } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

export function ExpertDashboardScreen() {
  const { goBack, skillExperts, handlePublishSkill, profileName } = useAppContext();

  // Form states
  const [showForm, setShowForm] = useState(false);
  const [teaching, setTeaching] = useState('');
  const [wants, setWants] = useState('');

  // Filter skills for Arjun Mehta (s1) or matching current profile
  const mySkills = skillExperts.filter(
    (exp) => exp.name === profileName || exp.id === 's1' || exp.id.startsWith('s_')
  );

  const handlePublish = () => {
    if (!teaching.trim() || !wants.trim()) {
      alert('Please fill out both fields.');
      return;
    }
    handlePublishSkill(teaching, wants);
    setTeaching('');
    setWants('');
    setShowForm(false);
  };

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

        {/* Share New Skill Form Card */}
        {showForm ? (
          <Card className="mb-6 p-5 relative border border-brand-violet/30">
            <TouchableOpacity
              onPress={() => setShowForm(false)}
              className="absolute top-4 right-4 w-7 h-7 bg-brand-charcoal border border-brand-border rounded-full items-center justify-center"
            >
              <X size={14} color="#A1A1AA" />
            </TouchableOpacity>

            <Text className="text-white font-extrabold text-sm mb-4 text-left">
              Share New Skill
            </Text>

            <Text className="text-zinc-400 text-[10px] uppercase font-bold tracking-wider mb-2 text-left">
              Skill / Topic You Can Teach
            </Text>
            <Input
              placeholder="e.g. React & Node.js, French Basics"
              value={teaching}
              onChangeText={setTeaching}
              containerClassName="mb-4"
            />

            <Text className="text-zinc-400 text-[10px] uppercase font-bold tracking-wider mb-2 text-left">
              What You Want in Swap
            </Text>
            <Input
              placeholder="e.g. Guitar Lessons, Coffee, discrete math prep"
              value={wants}
              onChangeText={setWants}
              containerClassName="mb-5"
            />

            <Button
              label="Publish Skill"
              onPress={handlePublish}
              variant="primary"
              className="w-full py-3"
            />
          </Card>
        ) : (
          <Button
            label="Share New Skill"
            onPress={() => setShowForm(true)}
            icon={<Plus size={16} color="#000" />}
            className="mb-6 w-full"
          />
        )}

        <Text className="text-white font-extrabold text-xs uppercase tracking-wider mb-4 text-left">
          Your Shared Expertise ({mySkills.length})
        </Text>

        {mySkills.length === 0 ? (
          <Card className="p-8 items-center justify-center">
            <Award size={24} color="#71717A" />
            <Text className="text-zinc-500 text-xs font-semibold mt-2">You haven't listed any expertise yet.</Text>
          </Card>
        ) : (
          mySkills.map((skill, idx) => (
            <Card key={idx} className="mb-4 p-4 bg-brand-card">
              <View className="flex-row items-center justify-between mb-3">
                <View className="items-start">
                  <Text className="text-white font-extrabold text-sm">{skill.teaching}</Text>
                  <Text className="text-zinc-400 text-[10px] mt-0.5 font-bold uppercase">Wants in Swap:</Text>
                  <Text className="text-brand-violet text-xs font-semibold mt-0.5">{skill.wants}</Text>
                </View>
                <Badge label="+15 XP" variant="violet" />
              </View>
            </Card>
          ))
        )}
      </ScrollView>
    </View>
  );
}
export default ExpertDashboardScreen;
