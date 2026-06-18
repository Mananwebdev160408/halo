import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Camera, User, Mail, Phone, MapPin, Key, BookOpen, Calendar, ShieldCheck, Check, ChevronDown } from 'lucide-react-native';
import { useAppContext } from '../../context/app-context';
import { Input } from '../../components/ui/input';

export function EditProfileScreen() {
  const {
    profileName,
    setProfileName,
    email,
    setEmail,
    profilePhone,
    setProfilePhone,
    selectedHostel,
    setSelectedHostel,
    profileRoom,
    setProfileRoom,
    profileCourse,
    setProfileCourse,
    selectedYear,
    setSelectedYear,
    goBack,
  } = useAppContext();

  const insets = useSafeAreaInsets();

  const [localName, setLocalName] = useState(profileName || 'Arjun Mehta');
  const [localEmail, setLocalEmail] = useState(email || 'arjun.mehta@university.edu');
  const [localPhone, setLocalPhone] = useState(profilePhone || '+91 98765 43210');
  const [localHostel, setLocalHostel] = useState(selectedHostel || 'SR Hostel');
  const [localRoom, setLocalRoom] = useState(profileRoom || '402');
  const [localCourse, setLocalCourse] = useState(profileCourse || 'Computer Science');
  const [localYear, setLocalYear] = useState(selectedYear || '3rd Year');

  const [showHostelList, setShowHostelList] = useState(false);
  const [showYearList, setShowYearList] = useState(false);

  const handleSave = () => {
    setProfileName(localName);
    setEmail(localEmail);
    setProfilePhone(localPhone);
    setSelectedHostel(localHostel);
    setProfileRoom(localRoom);
    setProfileCourse(localCourse);
    setSelectedYear(localYear);
    goBack();
  };

  const hostels = ['SR Hostel', 'Krishna', 'Gandhi', 'Visva', 'New Hostel'];
  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Post-Grad'];

  return (
    <View className="flex-1 bg-brand-violet">
      {/* Header */}
      <View
        className="flex-row items-center px-5 pb-10 bg-brand-violet"
        style={{ paddingTop: insets.top + 10 }}
      >
        <TouchableOpacity
          onPress={goBack}
          className="w-10 h-10 rounded-full bg-brand-charcoal/90 items-center justify-center mr-4 border border-brand-border/20"
        >
          <ArrowLeft size={18} color="#7C3AED" strokeWidth={2.5} />
        </TouchableOpacity>
        <Text className="text-brand-charcoal font-black text-xl tracking-tight">
          Edit Profile
        </Text>
      </View>

      {/* Body Container */}
      <ScrollView
        className="flex-1 bg-brand-charcoal -mt-5 rounded-t-[32px] overflow-hidden"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 28, paddingHorizontal: 20, paddingBottom: 40 }}
      >
        {/* Avatar Area */}
        <View className="items-center mb-8">
          <View className="relative w-24 h-24 rounded-full border-2 border-brand-violet border-dashed items-center justify-center p-1">
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150' }}
              className="w-[84px] h-[84px] rounded-full object-cover"
            />
            <TouchableOpacity className="absolute bottom-0 right-0 bg-brand-violet rounded-full w-7 h-7 items-center justify-center border-2 border-brand-charcoal">
              <Camera size={14} color="#000" strokeWidth={2.5} />
            </TouchableOpacity>
          </View>
          <Text className="text-white text-xl font-extrabold mt-3">
            {localName}
          </Text>
          <Text className="text-zinc-400 text-xs mt-1">
            {localYear} • {localCourse} • Room {localRoom}
          </Text>
        </View>

        {/* Form Fields */}
        <View className="space-y-4 mb-6">
          {/* Full Name */}
          <View>
            <Text className="text-zinc-500 text-[10px] uppercase font-black tracking-wider mb-2 text-left">
              Full Name
            </Text>
            <Input
              value={localName}
              onChangeText={setLocalName}
              placeholder="Full Name"
              icon={<User size={18} color="#7C3AED" />}
              containerClassName="bg-[#1E1E1E] border-brand-border"
            />
          </View>

          {/* Email */}
          <View>
            <Text className="text-zinc-500 text-[10px] uppercase font-black tracking-wider mb-2 text-left">
              Email
            </Text>
            <Input
              value={localEmail}
              onChangeText={setLocalEmail}
              placeholder="arjun.mehta@university.edu"
              keyboardType="email-address"
              icon={<Mail size={18} color="#7C3AED" />}
              containerClassName="bg-[#1E1E1E] border-brand-border"
            />
          </View>

          {/* Phone Number */}
          <View>
            <Text className="text-zinc-500 text-[10px] uppercase font-black tracking-wider mb-2 text-left">
              Phone Number
            </Text>
            <Input
              value={localPhone}
              onChangeText={setLocalPhone}
              placeholder="+91 98765 43210"
              keyboardType="phone-pad"
              icon={<Phone size={18} color="#7C3AED" />}
              containerClassName="bg-[#1E1E1E] border-brand-border"
            />
          </View>

          {/* Hostel Selection */}
          <View>
            <Text className="text-zinc-500 text-[10px] uppercase font-black tracking-wider mb-2 text-left">
              Hostel
            </Text>
            <TouchableOpacity
              onPress={() => setShowHostelList(!showHostelList)}
              className="bg-brand-gray border border-brand-border rounded-xl px-4 py-3.5 flex-row items-center justify-between bg-[#1E1E1E]"
            >
              <View className="flex-row items-center">
                <MapPin size={18} color="#7C3AED" className="mr-3" />
                <Text className="text-white text-sm font-medium">{localHostel}</Text>
              </View>
              <ChevronDown size={18} color="#71717A" />
            </TouchableOpacity>

            {showHostelList && (
              <View className="bg-[#1E1E1E] border border-brand-border rounded-xl p-2 mt-2 space-y-1">
                {hostels.map((h) => (
                  <TouchableOpacity
                    key={h}
                    onPress={() => {
                      setLocalHostel(h);
                      setShowHostelList(false);
                    }}
                    className={`p-3 rounded-lg flex-row justify-between items-center ${
                      localHostel === h ? 'bg-brand-violet/10' : ''
                    }`}
                  >
                    <Text className={`text-xs font-bold text-left ${localHostel === h ? 'text-brand-violet' : 'text-white'}`}>
                      {h}
                    </Text>
                    {localHostel === h && <Check size={14} color="#7C3AED" />}
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Room Number */}
          <View>
            <Text className="text-zinc-500 text-[10px] uppercase font-black tracking-wider mb-2 text-left">
              Room Number
            </Text>
            <Input
              value={localRoom}
              onChangeText={setLocalRoom}
              placeholder="Room Number"
              icon={<Key size={18} color="#7C3AED" />}
              containerClassName="bg-[#1E1E1E] border-brand-border"
            />
          </View>

          {/* Course */}
          <View>
            <Text className="text-zinc-500 text-[10px] uppercase font-black tracking-wider mb-2 text-left">
              Course
            </Text>
            <Input
              value={localCourse}
              onChangeText={setLocalCourse}
              placeholder="Course"
              icon={<BookOpen size={18} color="#7C3AED" />}
              containerClassName="bg-[#1E1E1E] border-brand-border"
            />
          </View>

          {/* Year */}
          <View>
            <Text className="text-zinc-500 text-[10px] uppercase font-black tracking-wider mb-2 text-left">
              Year
            </Text>
            <TouchableOpacity
              onPress={() => setShowYearList(!showYearList)}
              className="bg-brand-gray border border-brand-border rounded-xl px-4 py-3.5 flex-row items-center justify-between bg-[#1E1E1E]"
            >
              <View className="flex-row items-center">
                <Calendar size={18} color="#7C3AED" className="mr-3" />
                <Text className="text-white text-sm font-medium">{localYear}</Text>
              </View>
              <ChevronDown size={18} color="#71717A" />
            </TouchableOpacity>

            {showYearList && (
              <View className="bg-[#1E1E1E] border border-brand-border rounded-xl p-2 mt-2 space-y-1">
                {years.map((y) => (
                  <TouchableOpacity
                    key={y}
                    onPress={() => {
                      setLocalYear(y);
                      setShowYearList(false);
                    }}
                    className={`p-3 rounded-lg flex-row justify-between items-center ${
                      localYear === y ? 'bg-brand-violet/10' : ''
                    }`}
                  >
                    <Text className={`text-xs font-bold text-left ${localYear === y ? 'text-brand-violet' : 'text-white'}`}>
                      {y}
                    </Text>
                    {localYear === y && <Check size={14} color="#7C3AED" />}
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>

        {/* Verification Status Card */}
        <Text className="text-zinc-500 text-[10px] uppercase font-black tracking-wider mb-2 text-left">
          Verification Status
        </Text>
        <View className="bg-[#1E1E1E] border border-brand-border rounded-2xl p-4 mb-8 flex-row items-center">
          <View className="w-10 h-10 rounded-full bg-brand-violet/10 border border-brand-violet/20 items-center justify-center mr-4">
            <ShieldCheck size={20} color="#7C3AED" />
          </View>
          <View className="flex-1 items-start">
            <Text className="text-brand-violet text-sm font-black uppercase tracking-wider">
              Pro Verified
            </Text>
            <Text className="text-zinc-400 text-[10px] mt-1 text-left leading-normal">
              Your identity has been verified successfully.
            </Text>
          </View>
          <View className="w-5 h-5 rounded-full bg-brand-violet/10 border border-brand-violet/20 items-center justify-center">
            <Check size={12} color="#7C3AED" strokeWidth={3} />
          </View>
        </View>

        {/* Save Changes Button */}
        <TouchableOpacity
          onPress={handleSave}
          className="w-full bg-brand-violet py-4 rounded-2xl items-center justify-center mb-8 border border-brand-violet/20"
        >
          <Text className="text-black font-black text-xs uppercase tracking-wider">
            Save Changes
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

export default EditProfileScreen;
