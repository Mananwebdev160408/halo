import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Plus } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';

// Import App Context
import { AppContextProvider, useAppContext } from '../context/app-context';

// Import Common Layout & Modals
import { HeaderBar } from '../components/common/header-bar';
import { BottomNavBar } from '../components/common/bottom-nav-bar';
import { LocationModal } from '../components/common/location-modal';

// Import Feature Screens
import { EmailVerifyScreen } from '../features/auth/email-verify-screen';
import { OtpVerifyScreen } from '../features/auth/otp-verify-screen';
import { ProfileSetupScreen } from '../features/auth/profile-setup-screen';
import { MarketplaceFeedScreen } from '../features/marketplace/marketplace-feed-screen';
import { ProductDetailScreen } from '../features/marketplace/product-detail-screen';
import { PostItemScreen } from '../features/marketplace/post-item-screen';
import { RentalsFeedScreen } from '../features/rentals/rentals-feed-screen';
import { RentalCalendarScreen } from '../features/rentals/rental-calendar-screen';
import { GigsBoardScreen } from '../features/gigs/gigs-board-screen';
import { PostNeedModal } from '../features/gigs/post-need-modal';
import { SkillSwapScreen } from '../features/skills/skill-swap-screen';
import { LostFoundScreen } from '../features/lost-found/lost-found-screen';
import { ClaimModal } from '../features/lost-found/claim-modal';
import { ChatScreen } from '../features/chat/chat-screen';
import { ProfileScreen } from '../features/profile/profile-screen';
import { EditProfileScreen } from '../features/profile/edit-profile-screen';
import { AccountSettingsScreen } from '../features/profile/account-settings-screen';
import { RentalManagerScreen } from '../features/rentals/rental-manager-screen';
import { ExpertDashboardScreen } from '../features/skills/expert-dashboard-screen';
import { ErrandsScreen } from '../features/gigs/errands-screen';
import { GigTrackerScreen } from '../features/gigs/gig-tracker-screen';

function AppContent() {
  const {
    screen,
    setScreen,
    activeTab,
    setShowPostNeedModal,
  } = useAppContext();

  // Render standalone/modal full screens
  if (screen === 'auth-email') {
    return <EmailVerifyScreen />;
  }
  if (screen === 'auth-otp') {
    return <OtpVerifyScreen />;
  }
  if (screen === 'auth-profile') {
    return <ProfileSetupScreen />;
  }
  if (screen === 'product-detail') {
    return <ProductDetailScreen />;
  }
  if (screen === 'rental-calendar') {
    return <RentalCalendarScreen />;
  }
  if (screen === 'chat-view') {
    return <ChatScreen />;
  }
  if (screen === 'post-item') {
    return <PostItemScreen />;
  }
  if (screen === 'lost-found') {
    return <LostFoundScreen />;
  }
  if (screen === 'rental-manager') {
    return <RentalManagerScreen />;
  }
  if (screen === 'expert-dashboard') {
    return <ExpertDashboardScreen />;
  }
  if (screen === 'errands') {
    return <ErrandsScreen />;
  }
  if (screen === 'gig-tracker') {
    return <GigTrackerScreen />;
  }
  if (screen === 'edit-profile') {
    return <EditProfileScreen />;
  }
  if (screen === 'account-settings') {
    return <AccountSettingsScreen />;
  }

  const isVioletHeaderTab = ['home', 'rentals', 'gigs', 'swap', 'profile'].includes(activeTab);

  // Render main Dashboard
  return (
    <View className="flex-1 bg-brand-charcoal text-white">
      <StatusBar style="light" />
      {/* Shared Header bar */}
      {!isVioletHeaderTab && <HeaderBar />}

      {/* Dynamic Tab Body */}
      <View className="flex-1">
        {activeTab === 'home' && <MarketplaceFeedScreen />}
        {activeTab === 'rentals' && <RentalsFeedScreen />}
        {activeTab === 'gigs' && <GigsBoardScreen />}
        {activeTab === 'swap' && <SkillSwapScreen />}
        {activeTab === 'profile' && <ProfileScreen />}
      </View>


      {/* Shared Bottom Nav Bar */}
      <BottomNavBar />

      {/* Floating Add action */}
      {activeTab !== 'profile' && (
        <TouchableOpacity
          onPress={() => {
            if (activeTab === 'home') {
              setScreen('post-item');
            } else if (activeTab === 'rentals') {
              setScreen('rental-manager');
            } else if (activeTab === 'gigs') {
              setShowPostNeedModal(true);
            } else if (activeTab === 'swap') {
              setScreen('expert-dashboard');
            }
          }}
          className="absolute bottom-20 right-5 w-12 h-12 bg-brand-violet rounded-full items-center justify-center shadow-lg border border-brand-violet/20 z-40"
        >
          <Plus size={24} color="#000" />
        </TouchableOpacity>
      )}

      {/* Modal overlays */}
      <LocationModal />
      <PostNeedModal />
      <ClaimModal />
    </View>
  );
}

export default function HomeScreen() {
  return (
    <AppContextProvider>
      <AppContent />
    </AppContextProvider>
  );
}
