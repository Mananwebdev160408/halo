import React, { createContext, useContext, useState } from 'react';
import { Alert } from 'react-native';
import mockDataRaw from '../mockdata.json';

export type ScreenState =
  | 'auth-email'
  | 'auth-otp'
  | 'auth-profile'
  | 'dashboard'
  | 'product-detail'
  | 'rental-calendar'
  | 'chat-view'
  | 'post-item'
  | 'lost-found'
  | 'rental-manager'
  | 'expert-dashboard'
  | 'errands'
  | 'gig-tracker'
  | 'edit-profile'
  | 'account-settings';

export type TabState = 'home' | 'rentals' | 'gigs' | 'swap' | 'profile';
export type HomeSubScreenState = 'directory' | 'marketplace';

interface AppContextType {
  // Navigation & View States
  screen: ScreenState;
  setScreen: (screen: ScreenState) => void;
  activeTab: TabState;
  setActiveTab: (tab: TabState) => void;
  homeSubScreen: HomeSubScreenState;
  setHomeSubScreen: (subScreen: HomeSubScreenState) => void;
  segment: 'need' | 'provide';
  setSegment: (seg: 'need' | 'provide') => void;
  screenHistory: ScreenState[];
  navigate: (screen: ScreenState) => void;
  goBack: () => void;

  // Global Data States
  email: string;
  setEmail: (email: string) => void;
  profileName: string;
  setProfileName: (name: string) => void;
  profilePhone: string;
  setProfilePhone: (phone: string) => void;
  selectedHostel: string;
  setSelectedHostel: (hostel: string) => void;
  filterHostel: string;
  setFilterHostel: (hostel: string) => void;
  selectedYear: string;
  setSelectedYear: (year: string) => void;
  profileRoom: string;
  setProfileRoom: (room: string) => void;
  profileCourse: string;
  setProfileCourse: (course: string) => void;

  marketplaceItems: typeof mockDataRaw.marketplace;
  rentalItems: typeof mockDataRaw.rentals;
  gigGigs: typeof mockDataRaw.gigs;
  skillExperts: typeof mockDataRaw.skills.experts;
  skillMatches: typeof mockDataRaw.skills.matches;
  lostFoundItems: typeof mockDataRaw.lostAndFound;
  activeChat: typeof mockDataRaw.chats.aman;
  chats: typeof mockDataRaw.chats;
  setActiveChat: (chat: any) => void;

  // Selected Detail Sub-States
  selectedProduct: any;
  setSelectedProduct: (product: any) => void;
  selectedRental: any;
  setSelectedRental: (rental: any) => void;
  selectedLostItem: any;
  setSelectedLostItem: (item: any) => void;

  // Modals
  showLocationModal: boolean;
  setShowLocationModal: (show: boolean) => void;
  showPostNeedModal: boolean;
  setShowPostNeedModal: (show: boolean) => void;
  showClaimModal: boolean;
  setShowClaimModal: (show: boolean) => void;

  // Filters & Search
  marketFilter: string;
  setMarketFilter: (filter: string) => void;
  marketSearch: string;
  setMarketSearch: (search: string) => void;
  rentalFilter: string;
  setRentalFilter: (filter: string) => void;

  sortBy: string;
  setSortBy: (sort: string) => void;
  minPrice: string;
  setMinPrice: (price: string) => void;
  maxPrice: string;
  setMaxPrice: (price: string) => void;

  // Form Inputs
  chatMessage: string;
  setChatMessage: (msg: string) => void;
  claimAnswer: string;
  setClaimAnswer: (ans: string) => void;
  newNeedText: string;
  setNewNeedText: (text: string) => void;
  newNeedRoom: string;
  setNewNeedRoom: (room: string) => void;
  newNeedFee: string;
  setNewNeedFee: (fee: string) => void;

  // Posting new item
  newItemTitle: string;
  setNewItemTitle: (title: string) => void;
  newItemDesc: string;
  setNewItemDesc: (desc: string) => void;
  newItemPrice: string;
  setNewItemPrice: (price: string) => void;
  newItemCondition: string;
  setNewItemCondition: (cond: string) => void;
  newItemCategory: string;
  setNewItemCategory: (cat: string) => void;

  // Actions
  handleSendEmail: () => void;
  handleVerifyOtp: () => void;
  handleCreateProfile: () => void;
  handlePublishListing: () => void;
  handlePostNeed: () => void;
  handleSendMessage: () => void;
  handleClaimSubmit: () => void;
  handlePublishRental: (title: string, pricePerDay: number, securityDeposit: number, category: string) => void;
  handlePublishSkill: (teaching: string, wants: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppContextProvider({ children }: { children: React.ReactNode }) {
  // Screen & Navigation Stack
  const [screen, setScreenState] = useState<ScreenState>('auth-email');
  const [screenHistory, setScreenHistory] = useState<ScreenState[]>(['auth-email']);
  const [activeTab, setActiveTab] = useState<TabState>('home');
  const [homeSubScreen, setHomeSubScreen] = useState<HomeSubScreenState>('marketplace');
  const [segment, setSegment] = useState<'need' | 'provide'>('need');


  const navigate = (newScreen: ScreenState) => {
    setScreenHistory((prev) => [...prev, newScreen]);
    setScreenState(newScreen);
  };

  const goBack = () => {
    if (screenHistory.length <= 1) return;
    const newHistory = [...screenHistory];
    newHistory.pop(); // Remove current
    const prevScreen = newHistory[newHistory.length - 1];
    setScreenHistory(newHistory);
    setScreenState(prevScreen);
  };

  // Form inputs
  const [email, setEmail] = useState('');
  const [profileName, setProfileName] = useState('');
  const [profilePhone, setProfilePhone] = useState('');
  const [selectedHostel, setSelectedHostel] = useState('SR Hostel');
  const [filterHostel, setFilterHostel] = useState('All');
  const [selectedYear, setSelectedYear] = useState('2nd Year');
  const [profileRoom, setProfileRoom] = useState('Room 402');
  const [profileCourse, setProfileCourse] = useState('Computer Science');

  // App Global State
  const [marketplaceItems, setMarketplaceItems] = useState(mockDataRaw.marketplace);
  const [rentalItems, setRentalItems] = useState(mockDataRaw.rentals);
  const [gigGigs, setGigGigs] = useState(mockDataRaw.gigs);
  const [skillExperts, setSkillExperts] = useState(mockDataRaw.skills.experts);
  const [skillMatches, setSkillMatches] = useState(mockDataRaw.skills.matches);
  const [lostFoundItems, setLostFoundItems] = useState(mockDataRaw.lostAndFound);
  const [chats, setChats] = useState(mockDataRaw.chats);
  const [activeChatId, setActiveChatId] = useState<string>('aman');

  const activeChat = (chats as any)[activeChatId] || (chats as any)['aman'];
  const setActiveChat = (chat: any) => {
    setActiveChatId(chat.id || 'aman');
  };

  // Selected sub-states
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [selectedRental, setSelectedRental] = useState<any>(null);
  const [selectedLostItem, setSelectedLostItem] = useState<any>(null);

  // Modal Visibility
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showPostNeedModal, setShowPostNeedModal] = useState(false);
  const [showClaimModal, setShowClaimModal] = useState(false);

  // Filters
  const [marketFilter, setMarketFilter] = useState('ALL');
  const [marketSearch, setMarketSearch] = useState('');
  const [rentalFilter, setRentalFilter] = useState('ALL');

  const [sortBy, setSortBy] = useState('newest');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // Input states
  const [chatMessage, setChatMessage] = useState('');
  const [claimAnswer, setClaimAnswer] = useState('');
  const [newNeedText, setNewNeedText] = useState('');
  const [newNeedRoom, setNewNeedRoom] = useState('');
  const [newNeedFee, setNewNeedFee] = useState('');

  // New item states
  const [newItemTitle, setNewItemTitle] = useState('');
  const [newItemDesc, setNewItemDesc] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [newItemCondition, setNewItemCondition] = useState('Like New');
  const [newItemCategory, setNewItemCategory] = useState('Electronics');

  // Actions
  const handleSendEmail = () => {
    if (!email.toLowerCase().endsWith('.edu') && !email.toLowerCase().endsWith('.edu.in')) {
      Alert.alert('Verification Error', 'Please enter a valid university email address (.edu or .edu.in)');
      return;
    }
    navigate('auth-otp');
  };

  const handleVerifyOtp = () => {
    navigate('auth-profile');
  };

  const handleCreateProfile = () => {
    if (!profileName.trim()) {
      Alert.alert('Profile Error', 'Please enter your full name');
      return;
    }
    navigate('dashboard');
  };

  const handlePublishListing = () => {
    if (!newItemTitle.trim() || !newItemPrice.trim()) {
      Alert.alert('Listing Error', 'Please fill out the item title and price');
      return;
    }
    const newItem = {
      id: `m_${Date.now()}`,
      title: newItemTitle,
      price: parseInt(newItemPrice) || 0,
      hostel: selectedHostel,
      condition: newItemCondition,
      category: newItemCategory,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
      description: newItemDesc || 'No description provided.',
      sellerName: profileName || 'Arjun Mehta',
      sellerRating: '5.0',
      sellerDeals: 1,
      sellerAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100',
      status: 'ACTIVE',
    };
    setMarketplaceItems([newItem, ...marketplaceItems]);
    setNewItemTitle('');
    setNewItemDesc('');
    setNewItemPrice('');
    navigate('dashboard');
    setActiveTab('home');
    setHomeSubScreen('marketplace');
  };

  const handlePostNeed = () => {
    if (!newNeedText.trim() || !newNeedFee.trim()) {
      Alert.alert('Error', 'Please enter your need and offering fee');
      return;
    }
    const newGig = {
      id: `g_${Date.now()}`,
      title: newNeedText,
      from: 'Hostel Canteen',
      to: `${selectedHostel}, ${newNeedRoom || 'Room 101'}`,
      fee: parseInt(newNeedFee) || 20,
      status: 'Pending',
      userName: profileName || 'Arjun Mehta',
      userAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100',
      time: 'Just now',
      category: 'Food',
    };
    setGigGigs([newGig, ...gigGigs]);
    setNewNeedText('');
    setNewNeedRoom('');
    setNewNeedFee('');
    setShowPostNeedModal(false);
    setActiveTab('gigs');
    setSegment('need');
  };

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;
    const newMsg = {
      sender: 'me' as const,
      text: chatMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const currentChat = (chats as any)[activeChatId] || (chats as any)['aman'];
    const updatedChat = {
      ...currentChat,
      messages: [...currentChat.messages, newMsg],
    };

    setChats((prev) => ({
      ...prev,
      [activeChatId]: updatedChat,
    }));
    setChatMessage('');

    setTimeout(() => {
      const autoReply = {
        sender: 'partner' as const,
        text: "Sounds good to me, deal! Let's coordinate at the spot.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setChats((prev) => {
        const chatObj = (prev as any)[activeChatId] || (prev as any)['aman'];
        return {
          ...prev,
          [activeChatId]: {
            ...chatObj,
            messages: [...chatObj.messages, autoReply],
          },
        };
      });
    }, 1500);
  };

  const handleClaimSubmit = () => {
    if (!claimAnswer.trim()) {
      Alert.alert('Verification Answer', 'Please describe a unique feature to verify ownership.');
      return;
    }
    Alert.alert('Claim Submitted', 'Claim proposal submitted successfully! The founder will verify your proof.');
    setClaimAnswer('');
    setShowClaimModal(false);
  };

  const handlePublishRental = (title: string, pricePerDay: number, securityDeposit: number, category: string) => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title');
      return;
    }
    const newItem = {
      id: `r_${Date.now()}`,
      title,
      pricePerDay,
      securityDeposit,
      hostel: selectedHostel,
      status: 'Available Now',
      category,
      image: 'https://images.unsplash.com/photo-1571175432230-0190d154871e?w=500',
    };
    setRentalItems([newItem, ...rentalItems]);
    Alert.alert('Success', `Listed "${title}" for rent!`);
  };

  const handlePublishSkill = (teaching: string, wants: string) => {
    if (!teaching.trim() || !wants.trim()) {
      Alert.alert('Error', 'Please fill out both teaching and wants fields');
      return;
    }
    const newSkill = {
      id: `s_${Date.now()}`,
      name: profileName || 'Arjun Mehta',
      year: selectedYear || '3rd Year, CSE',
      rating: '5.0',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
      teaching,
      wants,
    };
    setSkillExperts([newSkill, ...skillExperts]);
    Alert.alert('Success', `Shared your skill: ${teaching}!`);
  };

  return (
    <AppContext.Provider
      value={{
        screen,
        setScreen: setScreenState,
        activeTab,
        setActiveTab,
        homeSubScreen,
        setHomeSubScreen,
        segment,
        setSegment,
        screenHistory,
        navigate,
        goBack,

        email,
        setEmail,
        profileName,
        setProfileName,
        profilePhone,
        setProfilePhone,
        selectedHostel,
        setSelectedHostel,
        filterHostel,
        setFilterHostel,
        selectedYear,
        setSelectedYear,
        profileRoom,
        setProfileRoom,
        profileCourse,
        setProfileCourse,

        marketplaceItems,
        rentalItems,
        gigGigs,
        skillExperts,
        skillMatches,
        lostFoundItems,
        activeChat,
        chats,
        setActiveChat,

        selectedProduct,
        setSelectedProduct,
        selectedRental,
        setSelectedRental,
        selectedLostItem,
        setSelectedLostItem,

        showLocationModal,
        setShowLocationModal,
        showPostNeedModal,
        setShowPostNeedModal,
        showClaimModal,
        setShowClaimModal,

        marketFilter,
        setMarketFilter,
        marketSearch,
        setMarketSearch,
        rentalFilter,
        setRentalFilter,

        sortBy,
        setSortBy,
        minPrice,
        setMinPrice,
        maxPrice,
        setMaxPrice,

        chatMessage,
        setChatMessage,
        claimAnswer,
        setClaimAnswer,
        newNeedText,
        setNewNeedText,
        newNeedRoom,
        setNewNeedRoom,
        newNeedFee,
        setNewNeedFee,

        newItemTitle,
        setNewItemTitle,
        newItemDesc,
        setNewItemDesc,
        newItemPrice,
        setNewItemPrice,
        newItemCondition,
        setNewItemCondition,
        newItemCategory,
        setNewItemCategory,

        handleSendEmail,
        handleVerifyOtp,
        handleCreateProfile,
        handlePublishListing,
        handlePostNeed,
        handleSendMessage,
        handleClaimSubmit,
        handlePublishRental,
        handlePublishSkill,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppContextProvider');
  }
  return context;
}
