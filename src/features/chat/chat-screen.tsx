import {
  ArrowLeft,
  CheckCheck,
  ChevronRight,
  Clock,
  Eye,
  Image as ImageIcon,
  Menu,
  MessageSquare,
  Plus,
  Search,
  Send,
  Settings,
  Shield,
  ShoppingBag,
  User,
  X,
} from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Card } from "../../components/ui/card";
import { useAppContext } from "../../context/app-context";

const isNegotiation = (text: string) => {
  const lowercase = text.toLowerCase();
  return (
    lowercase.includes("₹") ||
    lowercase.includes("rs.") ||
    lowercase.includes("rs ") ||
    lowercase.includes("price") ||
    lowercase.includes("offer") ||
    lowercase.includes("negotiate") ||
    lowercase.includes("negotiable") ||
    lowercase.includes("deal") ||
    (/\d+/.test(text) &&
      (lowercase.includes("do") ||
        lowercase.includes("firm") ||
        lowercase.includes("fixed") ||
        lowercase.includes("instead") ||
        lowercase.includes("off")))
  );
};

export function ChatScreen() {
  const {
    activeChat,
    chats,
    setActiveChat,
    chatMessage,
    setChatMessage,
    goBack,
    handleSendMessage,
    setScreen,
    setActiveTab,
    profileName,
  } = useAppContext();

  const insets = useSafeAreaInsets();
  const [viewMode, setViewMode] = useState<"list" | "detail">("detail");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSafetyBanner, setShowSafetyBanner] = useState(true);
  const scrollViewRef = useRef<ScrollView>(null);

  // Auto scroll to bottom in chat detail view
  useEffect(() => {
    if (viewMode === "detail") {
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 150);
    }
  }, [viewMode, activeChat.messages]);

  // Extract all chats into a list
  const chatList = Object.values(chats).filter(
    (chat: any) =>
      chat.partnerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.itemName.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // Suggestions for typing (from mockup Screen 3)
  const suggestions = ['"soon!"', "soon! 😊", "soona"];

  if (viewMode === "list") {
    return (
      <View className="flex-1 bg-brand-amber w-full">
        {/* Header Banner */}
        <View
          className="bg-brand-amber px-5 pb-6"
          style={{ paddingTop: insets.top + 10 }}
        >
          {/* Top menu + chat status */}
          <View className="flex-row justify-between items-center mb-4">
            <TouchableOpacity className="w-10 h-10 rounded-xl bg-black/10 items-center justify-center">
              <Menu size={18} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity className="w-10 h-10 rounded-xl bg-black/10 items-center justify-center">
              <MessageSquare size={18} color="#000" />
            </TouchableOpacity>
          </View>

          {/* User Name */}
          <Text className="text-black/75 text-xs font-semibold uppercase tracking-wider text-left">
            Hey, {profileName || "Aman"} 👋
          </Text>
          <Text className="text-black text-3xl font-black mt-0.5 text-left">
            Your Conversations
          </Text>

          {/* Search Box */}
          <View className="bg-black/10 border border-black/10 px-4 py-2.5 rounded-2xl mt-4 flex-row items-center">
            <Search size={16} color="#000" />
            <TextInput
              placeholder="Search conversations..."
              placeholderTextColor="rgba(0, 0, 0, 0.6)"
              value={searchQuery}
              onChangeText={setSearchQuery}
              className="text-black text-xs ml-2.5 flex-1 text-left"
            />
          </View>
        </View>

        {/* Conversations List Scrollable */}
        <ScrollView
          className="flex-1 -mt-4 bg-brand-charcoal rounded-t-[32px] overflow-hidden"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 20, paddingBottom: 40 }}
          decelerationRate="normal"
          scrollEventThrottle={16}
        >
          {/* Safety Advisory Banner */}
          <Card className="flex-row items-center mx-5 mb-5 p-4 bg-[#1E1E1E] border border-brand-border">
            <Shield size={18} color="#F2AA42" className="flex-shrink-0" />
            <Text className="text-zinc-400 text-xs font-medium ml-3 flex-1 text-left leading-normal">
              Safe Exchange: Meet in public places like the Library or Mess.
            </Text>
            <ChevronRight size={14} color="#71717A" />
          </Card>

          {/* List Items */}
          <View className="px-5">
            {chatList.map((chat: any) => {
              const lastMsg = chat.messages[chat.messages.length - 1];
              return (
                <TouchableOpacity
                  key={chat.id}
                  onPress={() => {
                    setActiveChat(chat);
                    setViewMode("detail");
                  }}
                  className="bg-[#1E1E1E] border border-brand-border/60 p-4 rounded-2xl mb-3 flex-row items-center justify-between"
                >
                  <View className="flex-row items-center flex-1 mr-3">
                    <Image
                      source={{ uri: chat.partnerAvatar }}
                      className="w-12 h-12 rounded-full border border-brand-amber/20 object-cover"
                    />
                    <View className="ml-3 items-start flex-1">
                      <Text
                        className="text-white font-extrabold text-sm"
                        numberOfLines={1}
                      >
                        {chat.partnerName}
                      </Text>
                      <Text
                        className="text-zinc-400 text-[10px] font-semibold mt-0.5"
                        numberOfLines={1}
                      >
                        {chat.itemName} • ₹{chat.itemPrice.toLocaleString()}
                      </Text>
                      <Text
                        className="text-zinc-500 text-xs mt-1"
                        numberOfLines={1}
                      >
                        {lastMsg ? lastMsg.text : "No messages yet"}
                      </Text>
                    </View>
                  </View>
                  <View className="items-end justify-between h-11">
                    <Text className="text-zinc-500 text-[10px]">
                      {chat.lastTime || "2:32 PM"}
                    </Text>
                    {chat.unreadCount > 0 && (
                      <View className="bg-[#EEB13D] w-5 h-5 rounded-full items-center justify-center">
                        <Text className="text-black text-[10px] font-black">
                          {chat.unreadCount}
                        </Text>
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>

        {/* Mock Bottom Navigation Bar */}
        <View
          className="bg-[#121212] border-t border-brand-border flex-row justify-around items-center w-full"
          style={{ paddingBottom: insets.bottom + 8, paddingTop: 10 }}
        >
          {[
            { label: "Home", icon: ShoppingBag, tab: "home" },
            { label: "Explore", icon: Search, tab: "home" },
            { label: "Sell", icon: Plus, tab: "post-item" },
            {
              label: "Messages",
              icon: MessageSquare,
              tab: "messages",
              active: true,
            },
            { label: "Profile", icon: User, tab: "profile" },
          ].map((item, idx) => (
            <TouchableOpacity
              key={idx}
              onPress={() => {
                if (item.tab === "messages") {
                  setViewMode("list");
                } else if (item.tab === "post-item") {
                  setScreen("post-item");
                } else {
                  setScreen("dashboard");
                  setActiveTab(item.tab as any);
                }
              }}
              className="items-center flex-1"
            >
              <item.icon
                size={20}
                color={item.active ? "#F2AA42" : "#71717A"}
              />
              <Text
                className={`text-[9px] font-bold mt-1 ${item.active ? "text-brand-amber" : "text-zinc-500"}`}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  }

  // viewMode === 'detail' (Chat Detail Screen)
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-brand-charcoal"
    >
      {/* Header */}
      <View
        className="bg-[#121212] border-b border-brand-border/40 px-4 pb-3.5 flex-row items-center justify-between w-full"
        style={{ paddingTop: insets.top + 10 }}
      >
        <View className="flex-row items-center flex-1">
          <TouchableOpacity
            onPress={() => setViewMode("list")}
            className="w-9 h-9 rounded-full bg-[#1C1C1E] border border-brand-border/30 items-center justify-center mr-3"
          >
            <ArrowLeft size={16} strokeWidth={1.6} color="#FFF" />
          </TouchableOpacity>
          <Image
            source={{ uri: activeChat.partnerAvatar }}
            className="w-9 h-9 rounded-full object-cover border border-brand-amber/20"
          />
          <View className="ml-3 items-start flex-1">
            <Text
              className="text-white text-xs font-black tracking-tight"
              numberOfLines={1}
            >
              {activeChat.partnerName}
            </Text>
            <Text
              className="text-zinc-400 text-[9px] font-semibold mt-0.5"
              numberOfLines={1}
            >
              {activeChat.itemName} • ₹{activeChat.itemPrice.toLocaleString()}
            </Text>
          </View>
        </View>

        {/* Right Header info/actions */}
        <View className="flex-row items-center">
          <View className="bg-brand-red/10 border border-brand-red/20 px-3 py-1.5 rounded-full flex-row items-center">
            <Clock size={10} strokeWidth={1.6} color="#E05A47" />
            <Text className="text-brand-red text-[10px] font-mono font-black ml-1.5">
              {activeChat.timeLeft || "23:54:12"}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => alert(`Details for listing: ${activeChat.itemName}`)}
            className="w-9 h-9 rounded-full bg-[#1C1C1E] border border-brand-border/30 items-center justify-center ml-2.5"
          >
            <Eye size={16} strokeWidth={1.6} color="#F2AA42" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Safety Warning closable banner */}
      {showSafetyBanner && (
        <View className="bg-brand-amber/5 border-y border-brand-amber/15 px-4 py-2.5 flex-row items-center justify-between">
          <View className="flex-row items-center flex-1 mr-3">
            <Shield
              size={12}
              strokeWidth={1.6}
              color="#F2AA42"
              className="flex-shrink-0"
            />
            <Text className="text-brand-amber text-[9px] font-black ml-2.5 flex-1 text-left leading-normal">
              Safe Exchange: Meet in public places like the Library or Mess.
            </Text>
          </View>
          <TouchableOpacity onPress={() => setShowSafetyBanner(false)}>
            <X size={12} color="#71717A" />
          </TouchableOpacity>
        </View>
      )}

      {/* Message History list */}
      <ScrollView
        ref={scrollViewRef}
        className="flex-1 px-4 w-full bg-brand-charcoal"
        contentContainerStyle={{ paddingBottom: 30, paddingTop: 15 }}
        showsVerticalScrollIndicator={false}
        decelerationRate="normal"
        scrollEventThrottle={16}
      >
        {/* Today separator */}
        <Text className="text-zinc-600 text-[9px] font-black uppercase tracking-widest text-center my-4">
          TODAY
        </Text>

        {activeChat.messages.map((msg: any, i: number) => {
          const isMe = msg.sender === "me";
          const isNegotiationMsg = isNegotiation(msg.text);
          return (
            <View
              key={i}
              className={`flex-row items-center w-full mb-4.5 ${
                isMe ? "justify-end" : "justify-start"
              }`}
            >
              <View className={`max-w-[78%] ${isMe ? "items-end" : "items-start"}`}>
                <View
                  className={`px-4.5 py-3 rounded-[22px] ${
                    isMe
                      ? "bg-brand-amber rounded-tr-[4px] shadow-sm"
                      : "bg-brand-card border border-brand-border/30 rounded-tl-[4px]"
                  }`}
                >
                  <Text
                    className={`text-[13px] font-medium leading-relaxed ${
                      isMe ? "text-black" : "text-zinc-200"
                    }`}
                  >
                    {msg.text}
                  </Text>
                </View>

                <View className="flex-row items-center mt-1.5 px-1 space-x-1.5">
                  <Text className="text-[8px] text-zinc-500 font-medium">
                    {msg.time}
                  </Text>
                  {isMe && (
                    <CheckCheck size={11} color="#f2a941" strokeWidth={2.5} />
                  )}
                </View>
              </View>

              {isNegotiationMsg && (
                <TouchableOpacity
                  onPress={() => alert("Quick Offer options: Accept ₹1,000 | Counter | Decline")}
                  className="w-9 h-9 rounded-full bg-brand-card border border-brand-border/40 items-center justify-center ml-2.5 shadow-md"
                >
                  <Settings size={14} color="#71717A" strokeWidth={1.8} />
                </TouchableOpacity>
              )}
            </View>
          );
        })}
      </ScrollView>

      {/* Suggestion Quick Replies (Screen 3 style) */}
      <View className="bg-brand-charcoal py-1 w-full">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="flex-row px-4"
          contentContainerStyle={{ paddingRight: 32, gap: 10 }}
        >
          {suggestions.map((sug, idx) => (
            <TouchableOpacity
              key={idx}
              onPress={() => setChatMessage(sug.replace(/"/g, ""))}
              className="bg-brand-card border border-brand-border px-4 py-2 rounded-full"
            >
              <Text className="text-zinc-400 text-[11px] font-bold">{sug}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Bottom Send Controls */}
      <SafeAreaView
        edges={["bottom"]}
        className="bg-brand-charcoal border-t border-brand-border/40 px-4 pt-3 pb-2 w-full"
      >
        <View className="flex-row items-center w-full">
          <View className="flex-1 bg-brand-card border border-brand-border/40 rounded-[24px] px-3.5 py-1.5 flex-row items-center mr-3 h-12">
            <TouchableOpacity className="w-7 h-7 rounded-full bg-brand-charcoal/85 items-center justify-center mr-2">
              <Plus size={15} strokeWidth={2.2} color="#71717A" />
            </TouchableOpacity>
            <TextInput
              placeholder="Type a message..."
              placeholderTextColor="#52525B"
              value={chatMessage}
              onChangeText={setChatMessage}
              className="flex-1 text-white text-[13px] py-1 h-full text-left"
            />
            <TouchableOpacity
              onPress={() => alert("Attachments are disabled in this demo.")}
              className="ml-2.5 p-1"
            >
              <ImageIcon size={16} color="#71717A" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            onPress={handleSendMessage}
            className="w-11 h-11 bg-brand-amber rounded-full items-center justify-center shadow-lg border border-brand-amber/25 flex-shrink-0"
          >
            <Send size={16} strokeWidth={2.5} color="#000" />
          </TouchableOpacity>
        </View>

        <Text className="text-zinc-600 text-[9px] text-center mt-2.5">
          Messages disappear after 24 hours of inactivity.
        </Text>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

export default ChatScreen;
