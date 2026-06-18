import {
  Briefcase,
  Calendar,
  Repeat,
  ShoppingBag,
  User,
} from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TabState, useAppContext } from "../../context/app-context";

export function BottomNavBar() {
  const { activeTab, setActiveTab, setScreen, setHomeSubScreen } =
    useAppContext();

  const tabs = [
    { label: "Marketplace", tab: "home" as TabState, icon: ShoppingBag },
    { label: "Rentals", tab: "rentals" as TabState, icon: Calendar },
    { label: "Gigs", tab: "gigs" as TabState, icon: Briefcase },
    { label: "Swap", tab: "swap" as TabState, icon: Repeat },
    { label: "Profile", tab: "profile" as TabState, icon: User },
  ];

  return (
    <SafeAreaView
      edges={["bottom"]}
      className="bg-brand-charcoal border-t border-brand-border py-1.5 flex-row justify-around items-center w-full"
    >
      {tabs.map((btn) => {
        const active = activeTab === btn.tab;
        return (
          <TouchableOpacity
            key={btn.tab}
            onPress={() => {
              setActiveTab(btn.tab);
              setScreen("dashboard");
            }}
            className="items-center py-1 flex-1 relative"
          >
            {active && (
              <View className="absolute -top-1.5 left-4 right-4 h-0.5 bg-brand-violet rounded-full" />
            )}

            <btn.icon
              size={20}
              strokeWidth={1.6}
              color={active ? "#7C3AED" : "#71717A"}
            />
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              className={`text-[9px] font-bold mt-1 text-center ${active ? "text-brand-violet" : "text-zinc-500"}`}
            >
              {btn.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </SafeAreaView>
  );
}
export default BottomNavBar;
