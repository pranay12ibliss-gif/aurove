
import React, { useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
  Dimensions,
  Platform,
  TextInput,
  KeyboardAvoidingView,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CustomerBottomNavigation from '../../navigation/CustomerBottomNavigation';
import { useApp } from '../../context/AppContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const isTinyPhone = SCREEN_WIDTH <= 340;
const isSmallPhone = SCREEN_WIDTH <= 375;

const H_PAD = isTinyPhone ? 12 : isSmallPhone ? 14 : 18;

const COLORS = {
  primary: '#062D67',
  teal: '#008D95',
  green: '#149846',
  orange: '#EF8A14',
  red: '#E92014',
  text: '#0A2A5E',
  muted: '#5D6B86',
  lightMuted: '#8792A8',
  border: '#E7ECF3',
  white: '#FFFFFF',
  bg: '#F8FBFF',
  softTeal: '#EAF9F8',
  softGreen: '#E9F8ED',
  softRed: '#FFF1F1',
  softBlue: '#EEF6FF',
  softOrange: '#FFF4DE',
  softPurple: '#F4ECFF',
  purple: '#6941C6',
};

const LOGO = require('../../assets/images/homelogo.png');

const DEFAULT_PROFILE_IMAGE =
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80';

const SUPPORT_PHONE = '+919876543210';
const SUPPORT_EMAIL = 'support@aurovrealty.com';

const SUPPORT_OPTIONS = [
  {
    id: 'admin-message',
    title: 'Message Operations',
    subtitle: 'Send problem directly to Operations Head',
    icon: 'shield-checkmark-outline',
    route: 'CustomerMessageAdminScreen',
  },
  {
    id: 'live',
    title: 'Live Chat',
    subtitle: 'Chat with our support team',
    icon: 'chatbubble-ellipses-outline',
    route: 'CustomerLiveChatScreen',
  },
  {
    id: 'call',
    title: 'Call Support',
    subtitle: 'Talk to our support executive',
    icon: 'call-outline',
    route: 'CustomerCallSupportScreen',
  },
  {
    id: 'ticket',
    title: 'Raise Ticket',
    subtitle: 'Submit your query or issue',
    icon: 'ticket-outline',
    route: 'CustomerRaiseTicketScreen',
  },
];

const SUPPORT_TEAM = [
  {
    id: 'team-1',
    name: 'Operations Support',
    role: 'Operations Help Desk',
    status: 'Online',
    phone: SUPPORT_PHONE,
    email: SUPPORT_EMAIL,
    avatar: DEFAULT_PROFILE_IMAGE,
  },
  {
    id: 'team-2',
    name: 'Booking Help Desk',
    role: 'Booking Support',
    status: 'Available',
    phone: '+919123456789',
    email: 'bookings@aurovrealty.com',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'team-3',
    name: 'Document Support',
    role: 'Document Support',
    status: 'Available',
    phone: '+919000011111',
    email: 'documents@aurovrealty.com',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
];

const FAQS = [
  {
    id: 'faq-1',
    question: 'How to send a problem to Operations Head?',
    answer:
      'Open Support, tap Message Operations, select issue type, enter subject and message, then submit. Operations Head will receive it directly.',
  },
  {
    id: 'faq-2',
    question: 'How to view saved documents?',
    answer:
      'Open Profile, tap Saved Documents, and you can view your saved booking documents. You can also save documents from the booking document screen.',
  },
  {
    id: 'faq-3',
    question: 'How to check booking status?',
    answer:
      'Open My Bookings from the bottom navigation or profile screen. Tap your booking card to view booking status, payment details, visit details, and documents.',
  },
  {
    id: 'faq-4',
    question: 'How to reschedule a site visit?',
    answer:
      'Open your booking details and check the site visit section. You can also use Message Operations, Live Chat, Call Support, or Raise Ticket to request a new visit time.',
  },
];

const ISSUE_CATEGORIES = [
  'Booking Issue',
  'Payment Issue',
  'Document Issue',
  'Site Visit Issue',
  'Unit / Plot Issue',
  'Other Problem',
];

const PRIORITIES = ['Normal', 'Important', 'Urgent'];

const INITIAL_AI_MESSAGES = [
  {
    id: 'ai-1',
    sender: 'bot',
    text: 'Hi 👋 I am your Aurov AI assistant. Ask me about bookings, documents, payments, site visits, or how to send a problem to Operations Head.',
  },
];

const INITIAL_LIVE_MESSAGES = [
  {
    id: 'live-1',
    sender: 'agent',
    text: 'Hello! Welcome to Aurov Support. How can we help you today?',
  },
];

function clean(value, fallback = '') {
  if (value === undefined || value === null) return fallback;
  return String(value).trim() || fallback;
}

function getCustomerProfile(app) {
  const user = app?.auth?.user || {};
  const profile = app?.profiles?.customer || {};

  return {
    id: user.id || profile.id || profile.phone || user.phone || 'CUSTOMER-LOCAL',
    name: user.name || profile.name || 'Customer',
    phone: user.phone || user.mobile || profile.phone || profile.mobile || '',
    email: user.email || profile.email || '',
    avatar:
      user.avatar ||
      user.profileImage ||
      profile.avatar ||
      profile.profileImage ||
      DEFAULT_PROFILE_IMAGE,
  };
}

function getBookingOptions(app, customerId) {
  const bookingsFromGetter = app.getBookingsByCustomer?.(customerId);
  const source = Array.isArray(bookingsFromGetter) ? bookingsFromGetter : app.bookings || [];

  return source
    .filter(booking => customerId === 'CUSTOMER-LOCAL' || !booking.customerId || booking.customerId === customerId)
    .slice(0, 8)
    .map(booking => ({
      id: booking.id,
      label: `${booking.ventureName || booking.projectName || 'Booking'} - ${booking.unitNumber || booking.unitNo || booking.selectedUnitNo || '-'}`,
      raw: booking,
    }));
}

function openPhone(phone) {
  Linking.openURL(`tel:${phone}`).catch(() => {});
}

function openEmail(email, subject = 'Support Request', body = '') {
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);
  Linking.openURL(`mailto:${email}?subject=${encodedSubject}&body=${encodedBody}`).catch(() => {});
}

function getRouteNames(navigation) {
  const names = [];

  try {
    const state = navigation?.getState?.();
    if (Array.isArray(state?.routeNames)) names.push(...state.routeNames);

    const parent = navigation?.getParent?.();
    const parentState = parent?.getState?.();
    if (Array.isArray(parentState?.routeNames)) names.push(...parentState.routeNames);

    const grandParent = parent?.getParent?.();
    const grandParentState = grandParent?.getState?.();
    if (Array.isArray(grandParentState?.routeNames)) names.push(...grandParentState.routeNames);
  } catch (error) {
    return [];
  }

  return [...new Set(names)];
}

function safeNavigate(navigation, routeName, params = {}) {
  const availableRoutes = getRouteNames(navigation);

  if (availableRoutes.length > 0 && !availableRoutes.includes(routeName)) {
    return false;
  }

  navigation?.navigate?.(routeName, params);
  return true;
}

function navigateBack(navigation, fallback = 'SupportScreen') {
  if (navigation?.canGoBack?.()) {
    navigation.goBack();
    return;
  }

  safeNavigate(navigation, fallback);
}

function buildAdminMessagePayload({
  app,
  category,
  priority,
  title,
  description,
  selectedBooking,
  source = 'CUSTOMER_ADMIN_MESSAGE',
}) {
  const customer = getCustomerProfile(app);
  const ticketId = `ADM-MSG-${Date.now().toString().slice(-8)}`;

  return {
    id: ticketId,
    ticketId,
    source,
    category,
    priority,
    subject: clean(title),
    title: clean(title),
    message: clean(description),
    description: clean(description),
    status: 'OPEN',
    adminStatus: 'UNREAD',
    customerId: customer.id,
    customerName: customer.name,
    customerPhone: customer.phone,
    customerEmail: customer.email,
    bookingId: selectedBooking?.id || '',
    bookingTitle: selectedBooking?.label || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

function sendIssueToAdmin(app, payload) {
  if (typeof app.createSupportTicket === 'function') {
    app.createSupportTicket(payload);
    return true;
  }

  if (typeof app.sendMessageToAdmin === 'function') {
    app.sendMessageToAdmin(payload);
    return true;
  }

  if (typeof app.addSupportTicket === 'function') {
    app.addSupportTicket(payload);
    return true;
  }

  return false;
}

export default function SupportScreen({ navigation }) {
  const app = useApp();
  const customer = getCustomerProfile(app);

  const [toast, setToast] = useState('');

  const showToast = text => {
    setToast(text);
    setTimeout(() => setToast(''), 1700);
  };

  const goBack = () => {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
      return;
    }

    const opened = safeNavigate(navigation, 'CustomerProfile');

    if (!opened) {
      safeNavigate(navigation, 'CustomerHome');
    }
  };

  const goToScreen = (routeName, params = {}) => {
    const opened = safeNavigate(navigation, routeName, params);

    if (!opened) {
      showToast(`${routeName} not added in navigator`);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.screen}>
        <View pointerEvents="none" style={styles.topWatermark} />

        <SupportHeader
          profileImage={customer.avatar}
          navigation={navigation}
          onBack={goBack}
          onNotification={() => goToScreen('CustomerNotificationScreen')}
        />

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <Text style={styles.pageTitle}>Support</Text>
          <Text style={styles.pageSubtitle}>Send problems to Operations Head, contact support or use assistant</Text>

          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.adminDirectCard}
            onPress={() => goToScreen('CustomerMessageAdminScreen')}
          >
            <View style={styles.adminIconCircle}>
              <Ionicons name="shield-checkmark-outline" size={36} color={COLORS.teal} />
            </View>

            <View style={styles.adminDirectTextBox}>
              <Text style={styles.adminDirectTitle}>Send Problem to Operations Head</Text>
              <Text style={styles.adminDirectText}>
                Booking, payment, documents, site visit or any issue can be sent directly to Operations Head.
              </Text>

              <View style={styles.adminDirectButton}>
                <Text style={styles.adminDirectButtonText}>Message Operations</Text>
                <Ionicons name="arrow-forward" size={16} color={COLORS.white} />
              </View>
            </View>
          </TouchableOpacity>

          <View style={styles.aiCard}>
            <View style={styles.robotCircle}>
              <Ionicons name="sparkles" size={18} color={COLORS.teal} style={styles.sparkleIcon} />

              <View style={styles.robotFace}>
                <Ionicons name="happy-outline" size={isTinyPhone ? 46 : 54} color={COLORS.teal} />
              </View>
            </View>

            <View style={styles.aiTextBox}>
              <Text style={styles.aiTitle}>AI Assistant</Text>

              <Text style={styles.aiText}>
                Get instant help for bookings, documents and visits.
              </Text>

              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.aiButton}
                onPress={() => goToScreen('CustomerAIAssistantScreen')}
              >
                <Ionicons name="chatbubble-outline" size={17} color={COLORS.white} />
                <Text style={styles.aiButtonText}>Start Chat</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Support Options</Text>

          <View style={styles.listCard}>
            {SUPPORT_OPTIONS.map((item, index) => (
              <OptionRow
                key={item.id}
                item={item}
                isLast={index === SUPPORT_OPTIONS.length - 1}
                onPress={() => goToScreen(item.route)}
              />
            ))}
          </View>

          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitleNoMargin}>Support Team</Text>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.viewAllRow}
              onPress={() => showToast('All support members are visible')}
            >
              <Text style={styles.viewAllText}>View All</Text>
              <Ionicons name="chevron-forward" size={17} color={COLORS.teal} />
            </TouchableOpacity>
          </View>

          <View style={styles.teamCard}>
            {SUPPORT_TEAM.map((member, index) => (
              <TeamRow
                key={member.id}
                member={member}
                isLast={index === SUPPORT_TEAM.length - 1}
                onChat={() => goToScreen('CustomerLiveChatScreen', { member })}
                onCall={() => openPhone(member.phone)}
              />
            ))}
          </View>

          <Text style={styles.sectionTitle}>FAQ</Text>

          <View style={styles.listCard}>
            {FAQS.map((faq, index) => (
              <FAQRow
                key={faq.id}
                faq={faq}
                isLast={index === FAQS.length - 1}
                onPress={() => goToScreen('CustomerFAQDetailScreen', { faq })}
              />
            ))}
          </View>
        </ScrollView>

        <CustomerBottomNavigation navigation={navigation} activeTab="Profile" />

        {toast ? (
          <View style={styles.toast}>
            <Text style={styles.toastText}>{toast}</Text>
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

export function CustomerMessageAdminScreen({ navigation }) {
  const app = useApp();
  const customer = getCustomerProfile(app);

  const bookingOptions = useMemo(
    () => getBookingOptions(app, customer.id),
    [app.bookings, customer.id]
  );

  const [category, setCategory] = useState('Booking Issue');
  const [priority, setPriority] = useState('Normal');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submittedTicket, setSubmittedTicket] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = text => {
    setToast(text);
    setTimeout(() => setToast(''), 1800);
  };

  const submitToAdmin = () => {
    if (!title.trim()) {
      showToast('Please enter problem title');
      return;
    }

    if (!description.trim()) {
      showToast('Please describe your problem');
      return;
    }

    const payload = buildAdminMessagePayload({
      app,
      category,
      priority,
      title,
      description,
      selectedBooking,
      source: 'CUSTOMER_DIRECT_ADMIN_MESSAGE',
    });

    sendIssueToAdmin(app, payload);

    setSubmittedTicket(payload);
    setTitle('');
    setDescription('');
    showToast('Message sent to Operations Head successfully');
  };

  const createAnother = () => {
    setSubmittedTicket(null);
    setCategory('Booking Issue');
    setPriority('Normal');
    setSelectedBooking(null);
    setTitle('');
    setDescription('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.screen}>
          <View pointerEvents="none" style={styles.topWatermark} />

          <SupportHeader
            profileImage={customer.avatar}
            navigation={navigation}
            onBack={() => navigateBack(navigation, 'SupportScreen')}
          />

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            <Text style={styles.pageTitleSmall}>Message Operations</Text>
            <Text style={styles.pageSubtitle}>
              Send any problem directly to Operations Head. Operations will receive it as a support ticket.
            </Text>

            {submittedTicket ? (
              <View style={styles.successCard}>
                <View style={styles.successIconCircle}>
                  <Ionicons name="checkmark-circle" size={48} color={COLORS.green} />
                </View>

                <Text style={styles.successTitle}>Message Sent to Operations</Text>

                <Text style={styles.successText}>
                  Your message ID is {submittedTicket.id}. Operations Head will check your issue and contact you soon.
                </Text>

                <View style={styles.ticketInfoCard}>
                  <InfoLine label="Issue Type" value={submittedTicket.category} />
                  <InfoLine label="Priority" value={submittedTicket.priority} />
                  <InfoLine label="Customer" value={submittedTicket.customerName} />
                  <InfoLine label="Phone" value={submittedTicket.customerPhone || 'Not added'} />
                </View>

                <TouchableOpacity activeOpacity={0.85} style={styles.primaryButton} onPress={createAnother}>
                  <Ionicons name="add-circle-outline" size={19} color={COLORS.white} />
                  <Text style={styles.primaryButtonText}>Send Another Message</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.85}
                  style={styles.secondaryButton}
                  onPress={() => navigateBack(navigation, 'SupportScreen')}
                >
                  <Ionicons name="arrow-back" size={18} color={COLORS.teal} />
                  <Text style={styles.secondaryButtonText}>Back to Support</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <>
                <View style={styles.adminNoticeCard}>
                  <View style={styles.adminNoticeIcon}>
                    <Ionicons name="megaphone-outline" size={26} color={COLORS.teal} />
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={styles.adminNoticeTitle}>Direct Operations Message</Text>
                    <Text style={styles.adminNoticeText}>
                      Use this for urgent customer problems like booking approval, payment, documents, site visit, or unit details.
                    </Text>
                  </View>
                </View>

                <View style={styles.formCard}>
                  <Text style={styles.formLabelOnly}>Issue Category</Text>

                  <View style={styles.categoryRow}>
                    {ISSUE_CATEGORIES.map(item => {
                      const selected = category === item;

                      return (
                        <TouchableOpacity
                          key={item}
                          activeOpacity={0.82}
                          style={[styles.categoryChip, selected && styles.categoryChipActive]}
                          onPress={() => setCategory(item)}
                        >
                          <Text
                            style={[
                              styles.categoryChipText,
                              selected && styles.categoryChipTextActive,
                            ]}
                          >
                            {item}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  <Text style={styles.formLabelOnly}>Priority</Text>

                  <View style={styles.priorityRow}>
                    {PRIORITIES.map(item => {
                      const selected = priority === item;
                      const urgent = item === 'Urgent';

                      return (
                        <TouchableOpacity
                          key={item}
                          activeOpacity={0.82}
                          style={[
                            styles.priorityChip,
                            selected && styles.priorityChipActive,
                            selected && urgent && styles.priorityChipUrgent,
                          ]}
                          onPress={() => setPriority(item)}
                        >
                          <Ionicons
                            name={urgent ? 'alert-circle-outline' : 'flag-outline'}
                            size={14}
                            color={selected ? COLORS.white : urgent ? COLORS.red : COLORS.teal}
                          />
                          <Text
                            style={[
                              styles.priorityChipText,
                              selected && styles.priorityChipTextActive,
                            ]}
                          >
                            {item}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  {bookingOptions.length ? (
                    <>
                      <Text style={styles.formLabelOnly}>Related Booking Optional</Text>

                      <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.bookingChipScroll}
                      >
                        <TouchableOpacity
                          activeOpacity={0.82}
                          style={[
                            styles.bookingChip,
                            !selectedBooking && styles.bookingChipActive,
                          ]}
                          onPress={() => setSelectedBooking(null)}
                        >
                          <Text
                            style={[
                              styles.bookingChipText,
                              !selectedBooking && styles.bookingChipTextActive,
                            ]}
                          >
                            No Booking
                          </Text>
                        </TouchableOpacity>

                        {bookingOptions.map(item => {
                          const selected = selectedBooking?.id === item.id;

                          return (
                            <TouchableOpacity
                              key={item.id}
                              activeOpacity={0.82}
                              style={[styles.bookingChip, selected && styles.bookingChipActive]}
                              onPress={() => setSelectedBooking(item)}
                            >
                              <Text
                                style={[
                                  styles.bookingChipText,
                                  selected && styles.bookingChipTextActive,
                                ]}
                                numberOfLines={1}
                              >
                                {item.label}
                              </Text>
                            </TouchableOpacity>
                          );
                        })}
                      </ScrollView>
                    </>
                  ) : null}

                  <FormInput
                    label="Problem Title"
                    icon="create-outline"
                    value={title}
                    onChangeText={setTitle}
                    placeholder="Example: Payment not showing in booking"
                  />

                  <FormInput
                    label="Message to Operations"
                    icon="document-text-outline"
                    value={description}
                    onChangeText={setDescription}
                    placeholder="Explain your problem clearly"
                    multiline
                    isLast
                  />
                </View>

                <View style={styles.customerInfoCard}>
                  <Text style={styles.customerInfoTitle}>Customer Details Sent to Operations</Text>
                  <InfoLine label="Name" value={customer.name} />
                  <InfoLine label="Phone" value={customer.phone || 'Not added'} />
                  <InfoLine label="Email" value={customer.email || 'Not added'} />
                </View>

                <TouchableOpacity activeOpacity={0.85} style={styles.primaryButton} onPress={submitToAdmin}>
                  <Ionicons name="send-outline" size={19} color={COLORS.white} />
                  <Text style={styles.primaryButtonText}>Send Message to Operations</Text>
                </TouchableOpacity>
              </>
            )}
          </ScrollView>

          <CustomerBottomNavigation navigation={navigation} activeTab="Profile" />

          {toast ? (
            <View style={styles.toast}>
              <Text style={styles.toastText}>{toast}</Text>
            </View>
          ) : null}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function CustomerAIAssistantScreen({ navigation }) {
  const app = useApp();
  const customer = getCustomerProfile(app);
  const scrollRef = useRef(null);

  const [messages, setMessages] = useState(INITIAL_AI_MESSAGES);
  const [input, setInput] = useState('');
  const [toast, setToast] = useState('');

  const showToast = text => {
    setToast(text);
    setTimeout(() => setToast(''), 1700);
  };

  const getAIReply = text => {
    const value = text.toLowerCase();

    if (value.includes('admin') || value.includes('problem') || value.includes('issue')) {
      return 'To send your problem directly to admin, open Support → Message Operations. Select issue category, priority, and submit your message.';
    }

    if (value.includes('document')) {
      return 'To view saved documents, open Profile → Saved Documents. You can also save documents from your booking document page.';
    }

    if (value.includes('booking')) {
      return 'To check booking status, open My Bookings and tap your booking card. You can view status, amount, documents, and visit details there.';
    }

    if (value.includes('payment')) {
      return 'If payment is not showing, open Support → Message Operations and select Payment Issue.';
    }

    if (value.includes('visit')) {
      return 'Site visit details are available inside booking details. You can also message Operations Head to reschedule your visit.';
    }

    return 'I can help you with bookings, payments, documents, site visits, and sending problems to Operations Head.';
  };

  const sendMessage = (quickText = '') => {
    const text = (quickText || input).trim();

    if (!text) {
      showToast('Please type a message');
      return;
    }

    const userMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
    };

    const botMessage = {
      id: `bot-${Date.now() + 1}`,
      sender: 'bot',
      text: getAIReply(text),
    };

    setMessages(previous => [...previous, userMessage, botMessage]);
    setInput('');

    setTimeout(() => {
      scrollRef.current?.scrollToEnd?.({ animated: true });
    }, 100);
  };

  const openAdminMessage = () => {
    safeNavigate(navigation, 'CustomerMessageAdminScreen');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.screen}>
          <View pointerEvents="none" style={styles.topWatermark} />

          <SupportHeader
            profileImage={customer.avatar}
            navigation={navigation}
            onBack={() => navigateBack(navigation, 'SupportScreen')}
          />

          <ScrollView
            ref={scrollRef}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.chatScrollContent}
          >
            <View style={styles.chatHeroCard}>
              <View style={styles.chatRobotCircle}>
                <Ionicons name="happy-outline" size={isTinyPhone ? 38 : 44} color={COLORS.teal} />
              </View>

              <View style={styles.chatHeroTextBox}>
                <Text style={styles.chatHeroTitle}>AI Assistant</Text>
                <Text style={styles.chatHeroSubtitle}>
                  Ask anything about bookings, documents, support, or Operations messages.
                </Text>
              </View>
            </View>

            <TouchableOpacity activeOpacity={0.85} style={styles.adminMiniButton} onPress={openAdminMessage}>
              <Ionicons name="shield-checkmark-outline" size={17} color={COLORS.white} />
              <Text style={styles.adminMiniButtonText}>Send problem to admin</Text>
            </TouchableOpacity>

            <View style={styles.quickQuestionWrap}>
              {['Send problem to admin', 'Saved documents', 'Booking status', 'Site visit help'].map(item => (
                <TouchableOpacity
                  key={item}
                  activeOpacity={0.82}
                  style={styles.quickQuestionChip}
                  onPress={() => sendMessage(item)}
                >
                  <Text style={styles.quickQuestionText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {messages.map(message => (
              <MessageBubble key={message.id} message={message} />
            ))}
          </ScrollView>

          <View style={styles.chatInputBar}>
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Ask AI assistant..."
              placeholderTextColor="#9AA5B8"
              style={styles.chatInput}
            />

            <TouchableOpacity activeOpacity={0.85} style={styles.sendButton} onPress={() => sendMessage()}>
              <Ionicons name="send" size={18} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          {toast ? (
            <View style={styles.toast}>
              <Text style={styles.toastText}>{toast}</Text>
            </View>
          ) : null}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function CustomerLiveChatScreen({ navigation, route }) {
  const app = useApp();
  const customer = getCustomerProfile(app);
  const scrollRef = useRef(null);
  const member = route?.params?.member || SUPPORT_TEAM[0];

  const [messages, setMessages] = useState(INITIAL_LIVE_MESSAGES);
  const [input, setInput] = useState('');
  const [toast, setToast] = useState('');

  const showToast = text => {
    setToast(text);
    setTimeout(() => setToast(''), 1700);
  };

  const sendMessage = () => {
    const text = input.trim();

    if (!text) {
      showToast('Please type a message');
      return;
    }

    const userMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
    };

    const agentReply = {
      id: `agent-${Date.now() + 1}`,
      sender: 'agent',
      text: 'Thanks for sharing. Our support team will check and update you shortly. For admin-level issue, please use Message Operations.',
    };

    setMessages(previous => [...previous, userMessage, agentReply]);
    setInput('');

    setTimeout(() => {
      scrollRef.current?.scrollToEnd?.({ animated: true });
    }, 100);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.screen}>
          <View pointerEvents="none" style={styles.topWatermark} />

          <SupportHeader
            profileImage={customer.avatar}
            navigation={navigation}
            onBack={() => navigateBack(navigation, 'SupportScreen')}
          />

          <ScrollView
            ref={scrollRef}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.chatScrollContent}
          >
            <View style={styles.agentCard}>
              <Image source={{ uri: member.avatar }} style={styles.agentAvatar} />

              <View style={styles.agentInfo}>
                <Text style={styles.agentName} numberOfLines={1}>
                  {member.name}
                </Text>
                <Text style={styles.agentRole} numberOfLines={1}>
                  {member.role}
                </Text>

                <View style={styles.onlinePill}>
                  <View style={styles.onlineDot} />
                  <Text style={styles.onlineText}>Online now</Text>
                </View>
              </View>

              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.agentCallButton}
                onPress={() => openPhone(member.phone)}
              >
                <Ionicons name="call-outline" size={21} color={COLORS.teal} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.adminMiniButton}
              onPress={() => safeNavigate(navigation, 'CustomerMessageAdminScreen')}
            >
              <Ionicons name="shield-checkmark-outline" size={17} color={COLORS.white} />
              <Text style={styles.adminMiniButtonText}>Send this issue to admin</Text>
            </TouchableOpacity>

            {messages.map(message => (
              <MessageBubble key={message.id} message={message} />
            ))}
          </ScrollView>

          <View style={styles.chatInputBar}>
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Type your message..."
              placeholderTextColor="#9AA5B8"
              style={styles.chatInput}
            />

            <TouchableOpacity activeOpacity={0.85} style={styles.sendButton} onPress={sendMessage}>
              <Ionicons name="send" size={18} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          {toast ? (
            <View style={styles.toast}>
              <Text style={styles.toastText}>{toast}</Text>
            </View>
          ) : null}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function CustomerCallSupportScreen({ navigation }) {
  const app = useApp();
  const customer = getCustomerProfile(app);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.screen}>
        <View pointerEvents="none" style={styles.topWatermark} />

        <SupportHeader
          profileImage={customer.avatar}
          navigation={navigation}
          onBack={() => navigateBack(navigation, 'SupportScreen')}
        />

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <Text style={styles.pageTitleSmall}>Call Support</Text>
          <Text style={styles.pageSubtitle}>Talk directly with our support team.</Text>

          <View style={styles.callHeroCard}>
            <View style={styles.callIconCircle}>
              <Ionicons name="call" size={38} color={COLORS.teal} />
            </View>

            <Text style={styles.callTitle}>Need quick help?</Text>
            <Text style={styles.callText}>
              Our team is available Monday to Saturday, 9:00 AM to 7:00 PM.
            </Text>

            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.primaryButton}
              onPress={() => openPhone(SUPPORT_PHONE)}
            >
              <Ionicons name="call-outline" size={19} color={COLORS.white} />
              <Text style={styles.primaryButtonText}>Call Main Support</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.adminNoticeCard}
            onPress={() => safeNavigate(navigation, 'CustomerMessageAdminScreen')}
          >
            <View style={styles.adminNoticeIcon}>
              <Ionicons name="shield-checkmark-outline" size={26} color={COLORS.teal} />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.adminNoticeTitle}>Need admin action?</Text>
              <Text style={styles.adminNoticeText}>
                Send your problem directly to admin from here.
              </Text>
            </View>

            <Ionicons name="chevron-forward" size={22} color={COLORS.teal} />
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>Support Contacts</Text>

          {SUPPORT_TEAM.map(member => (
            <ContactCard
              key={member.id}
              member={member}
              onCall={() => openPhone(member.phone)}
              onEmail={() => openEmail(member.email)}
            />
          ))}
        </ScrollView>

        <CustomerBottomNavigation navigation={navigation} activeTab="Profile" />
      </View>
    </SafeAreaView>
  );
}

export function CustomerEmailSupportScreen({ navigation }) {
  const app = useApp();
  const customer = getCustomerProfile(app);

  const [subject, setSubject] = useState('Support Request');
  const [message, setMessage] = useState('');
  const [toast, setToast] = useState('');

  const showToast = text => {
    setToast(text);
    setTimeout(() => setToast(''), 1700);
  };

  const sendEmail = () => {
    if (!subject.trim() || !message.trim()) {
      showToast('Please enter subject and message');
      return;
    }

    openEmail(SUPPORT_EMAIL, subject, message);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.screen}>
          <View pointerEvents="none" style={styles.topWatermark} />

          <SupportHeader
            profileImage={customer.avatar}
            navigation={navigation}
            onBack={() => navigateBack(navigation, 'SupportScreen')}
          />

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            <Text style={styles.pageTitleSmall}>Email Support</Text>
            <Text style={styles.pageSubtitle}>Send your query and our team will reply soon.</Text>

            <View style={styles.formCard}>
              <FormInput
                label="Subject"
                icon="mail-outline"
                value={subject}
                onChangeText={setSubject}
                placeholder="Enter subject"
              />

              <FormInput
                label="Message"
                icon="document-text-outline"
                value={message}
                onChangeText={setMessage}
                placeholder="Describe your issue"
                multiline
                isLast
              />
            </View>

            <TouchableOpacity activeOpacity={0.85} style={styles.primaryButton} onPress={sendEmail}>
              <Ionicons name="send-outline" size={19} color={COLORS.white} />
              <Text style={styles.primaryButtonText}>Send Email</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.secondaryButton}
              onPress={() => safeNavigate(navigation, 'CustomerMessageAdminScreen')}
            >
              <Ionicons name="shield-checkmark-outline" size={18} color={COLORS.teal} />
              <Text style={styles.secondaryButtonText}>Send to Operations Instead</Text>
            </TouchableOpacity>

            <View style={styles.noteCard}>
              <Ionicons name="information-circle-outline" size={22} color={COLORS.teal} />
              <Text style={styles.noteText}>
                You can also email us directly at support@aurovrealty.com.
              </Text>
            </View>
          </ScrollView>

          <CustomerBottomNavigation navigation={navigation} activeTab="Profile" />

          {toast ? (
            <View style={styles.toast}>
              <Text style={styles.toastText}>{toast}</Text>
            </View>
          ) : null}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function CustomerRaiseTicketScreen({ navigation }) {
  const app = useApp();
  const customer = getCustomerProfile(app);

  const [category, setCategory] = useState('Booking Issue');
  const [priority, setPriority] = useState('Normal');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [ticketCreated, setTicketCreated] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = text => {
    setToast(text);
    setTimeout(() => setToast(''), 1700);
  };

  const submitTicket = () => {
    if (!title.trim() || !description.trim()) {
      showToast('Please enter title and description');
      return;
    }

    const payload = buildAdminMessagePayload({
      app,
      category,
      priority,
      title,
      description,
      selectedBooking: null,
      source: 'CUSTOMER_SUPPORT_TICKET',
    });

    sendIssueToAdmin(app, payload);
    setTicketCreated(payload);
    showToast('Ticket sent to admin successfully');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.screen}>
          <View pointerEvents="none" style={styles.topWatermark} />

          <SupportHeader
            profileImage={customer.avatar}
            navigation={navigation}
            onBack={() => navigateBack(navigation, 'SupportScreen')}
          />

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            <Text style={styles.pageTitleSmall}>Raise Ticket</Text>
            <Text style={styles.pageSubtitle}>Submit your query or issue. Operations Head will receive this ticket.</Text>

            {ticketCreated ? (
              <View style={styles.successCard}>
                <View style={styles.successIconCircle}>
                  <Ionicons name="checkmark-circle" size={44} color={COLORS.green} />
                </View>

                <Text style={styles.successTitle}>Ticket Created</Text>

                <Text style={styles.successText}>
                  Your ticket ID is {ticketCreated.id}. Our admin/support team will contact you shortly.
                </Text>

                <TouchableOpacity
                  activeOpacity={0.85}
                  style={styles.primaryButton}
                  onPress={() => {
                    setTicketCreated(null);
                    setTitle('');
                    setDescription('');
                  }}
                >
                  <Ionicons name="add-circle-outline" size={19} color={COLORS.white} />
                  <Text style={styles.primaryButtonText}>Create New Ticket</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <>
                <View style={styles.formCard}>
                  <Text style={styles.formLabelOnly}>Issue Category</Text>

                  <View style={styles.categoryRow}>
                    {ISSUE_CATEGORIES.slice(0, 4).map(item => {
                      const selected = category === item;

                      return (
                        <TouchableOpacity
                          key={item}
                          activeOpacity={0.82}
                          style={[styles.categoryChip, selected && styles.categoryChipActive]}
                          onPress={() => setCategory(item)}
                        >
                          <Text
                            style={[
                              styles.categoryChipText,
                              selected && styles.categoryChipTextActive,
                            ]}
                          >
                            {item}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  <Text style={styles.formLabelOnly}>Priority</Text>

                  <View style={styles.priorityRow}>
                    {PRIORITIES.map(item => {
                      const selected = priority === item;

                      return (
                        <TouchableOpacity
                          key={item}
                          activeOpacity={0.82}
                          style={[styles.priorityChip, selected && styles.priorityChipActive]}
                          onPress={() => setPriority(item)}
                        >
                          <Text
                            style={[
                              styles.priorityChipText,
                              selected && styles.priorityChipTextActive,
                            ]}
                          >
                            {item}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  <FormInput
                    label="Ticket Title"
                    icon="ticket-outline"
                    value={title}
                    onChangeText={setTitle}
                    placeholder="Enter ticket title"
                  />

                  <FormInput
                    label="Description"
                    icon="document-text-outline"
                    value={description}
                    onChangeText={setDescription}
                    placeholder="Describe your issue"
                    multiline
                    isLast
                  />
                </View>

                <TouchableOpacity activeOpacity={0.85} style={styles.primaryButton} onPress={submitTicket}>
                  <Ionicons name="send-outline" size={19} color={COLORS.white} />
                  <Text style={styles.primaryButtonText}>Submit Ticket to Operations</Text>
                </TouchableOpacity>
              </>
            )}
          </ScrollView>

          <CustomerBottomNavigation navigation={navigation} activeTab="Profile" />

          {toast ? (
            <View style={styles.toast}>
              <Text style={styles.toastText}>{toast}</Text>
            </View>
          ) : null}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function CustomerFAQDetailScreen({ navigation, route }) {
  const app = useApp();
  const customer = getCustomerProfile(app);
  const faq = route?.params?.faq || FAQS[0];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.screen}>
        <View pointerEvents="none" style={styles.topWatermark} />

        <SupportHeader
          profileImage={customer.avatar}
          navigation={navigation}
          onBack={() => navigateBack(navigation, 'SupportScreen')}
        />

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <Text style={styles.pageTitleSmall}>FAQ Details</Text>
          <Text style={styles.pageSubtitle}>Frequently asked support question.</Text>

          <View style={styles.faqDetailCard}>
            <View style={styles.faqDetailIcon}>
              <Ionicons name="help" size={34} color={COLORS.teal} />
            </View>

            <Text style={styles.faqDetailQuestion}>{faq.question}</Text>
            <Text style={styles.faqDetailAnswer}>{faq.answer}</Text>
          </View>

          <Text style={styles.sectionTitle}>Need More Help?</Text>

          <View style={styles.listCard}>
            <OptionRow
              item={{
                title: 'Message Operations',
                subtitle: 'Send problem directly to Operations Head',
                icon: 'shield-checkmark-outline',
              }}
              onPress={() => safeNavigate(navigation, 'CustomerMessageAdminScreen')}
            />

            <OptionRow
              item={{
                title: 'Live Chat',
                subtitle: 'Chat with our support team',
                icon: 'chatbubble-ellipses-outline',
              }}
              onPress={() => safeNavigate(navigation, 'CustomerLiveChatScreen')}
            />

            <OptionRow
              item={{
                title: 'Call Support',
                subtitle: 'Talk to our support executive',
                icon: 'call-outline',
              }}
              isLast
              onPress={() => safeNavigate(navigation, 'CustomerCallSupportScreen')}
            />
          </View>
        </ScrollView>

        <CustomerBottomNavigation navigation={navigation} activeTab="Profile" />
      </View>
    </SafeAreaView>
  );
}

export const CustomerSupportScreen = SupportScreen;

function SupportHeader({ navigation, onBack, onNotification, profileImage }) {
  return (
    <View style={styles.header}>
      <TouchableOpacity activeOpacity={0.75} onPress={onBack} style={styles.backButton}>
        <Ionicons name="arrow-back" size={isTinyPhone ? 22 : 25} color={COLORS.teal} />
      </TouchableOpacity>

      <Image source={LOGO} style={styles.logo} resizeMode="contain" />

      <TouchableOpacity
        activeOpacity={0.82}
        style={styles.notificationButton}
        onPress={() => {
          if (onNotification) {
            onNotification();
          } else {
            safeNavigate(navigation, 'CustomerNotificationScreen');
          }
        }}
      >
        <Ionicons name="notifications-outline" size={isTinyPhone ? 19 : 21} color={COLORS.primary} />
        <View style={styles.notificationDot} />
      </TouchableOpacity>

      <Image source={{ uri: profileImage || DEFAULT_PROFILE_IMAGE }} style={styles.headerAvatar} />
    </View>
  );
}

function OptionRow({ item, isLast, onPress }) {
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
      <View style={[styles.optionRow, !isLast && styles.optionBorder]}>
        <View style={styles.optionIconCircle}>
          <Ionicons name={item.icon} size={isTinyPhone ? 21 : 24} color={COLORS.teal} />
        </View>

        <View style={styles.optionTextBox}>
          <Text style={styles.optionTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.optionSubtitle} numberOfLines={1}>
            {item.subtitle}
          </Text>
        </View>

        <Ionicons name="chevron-forward" size={23} color="#7D879A" />
      </View>
    </TouchableOpacity>
  );
}

function TeamRow({ member, isLast, onChat, onCall }) {
  return (
    <View style={[styles.teamRow, !isLast && styles.teamBorder]}>
      <Image source={{ uri: member.avatar }} style={styles.teamAvatar} />

      <View style={styles.teamInfo}>
        <Text style={styles.teamName} numberOfLines={1}>
          {member.name}
        </Text>

        <Text style={styles.teamRole} numberOfLines={1}>
          {member.role}
        </Text>

        <View style={styles.statusPill}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>{member.status}</Text>
        </View>
      </View>

      <TouchableOpacity activeOpacity={0.8} style={styles.teamActionButton} onPress={onChat}>
        <Ionicons name="chatbubble-ellipses-outline" size={19} color={COLORS.teal} />
      </TouchableOpacity>

      <TouchableOpacity activeOpacity={0.8} style={styles.teamActionButton} onPress={onCall}>
        <Ionicons name="call-outline" size={19} color={COLORS.teal} />
      </TouchableOpacity>
    </View>
  );
}

function FAQRow({ faq, isLast, onPress }) {
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
      <View style={[styles.faqRow, !isLast && styles.faqBorder]}>
        <View style={styles.faqIconCircle}>
          <Ionicons name="help" size={19} color={COLORS.teal} />
        </View>

        <Text style={styles.faqText} numberOfLines={1}>
          {faq.question}
        </Text>

        <Ionicons name="chevron-forward" size={23} color="#7D879A" />
      </View>
    </TouchableOpacity>
  );
}

function MessageBubble({ message }) {
  const isUser = message.sender === 'user';

  return (
    <View style={[styles.messageWrap, isUser && styles.messageWrapUser]}>
      <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.agentBubble]}>
        <Text style={[styles.messageText, isUser && styles.userMessageText]}>
          {message.text}
        </Text>
      </View>
    </View>
  );
}

function ContactCard({ member, onCall, onEmail }) {
  return (
    <View style={styles.contactCard}>
      <Image source={{ uri: member.avatar }} style={styles.contactAvatar} />

      <View style={styles.contactInfo}>
        <Text style={styles.contactName} numberOfLines={1}>
          {member.name}
        </Text>
        <Text style={styles.contactRole} numberOfLines={1}>
          {member.role}
        </Text>
        <Text style={styles.contactTime} numberOfLines={1}>
          Mon - Sat, 9:00 AM - 7:00 PM
        </Text>
      </View>

      <TouchableOpacity activeOpacity={0.8} style={styles.contactActionButton} onPress={onEmail}>
        <Ionicons name="mail-outline" size={19} color={COLORS.teal} />
      </TouchableOpacity>

      <TouchableOpacity activeOpacity={0.8} style={styles.contactActionButton} onPress={onCall}>
        <Ionicons name="call-outline" size={19} color={COLORS.teal} />
      </TouchableOpacity>
    </View>
  );
}

function InfoLine({ label, value }) {
  return (
    <View style={styles.infoLine}>
      <Text style={styles.infoLineLabel}>{label}</Text>
      <Text style={styles.infoLineValue} numberOfLines={1}>
        {value || '-'}
      </Text>
    </View>
  );
}

function FormInput({
  label,
  icon,
  value,
  onChangeText,
  placeholder,
  multiline = false,
  isLast = false,
}) {
  return (
    <View style={[styles.formInputRow, isLast && styles.formInputLast]}>
      <View style={styles.inputLabelRow}>
        <Ionicons name={icon} size={18} color={COLORS.teal} />
        <Text style={styles.inputLabel}>{label}</Text>
      </View>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9AA5B8"
        multiline={multiline}
        style={[styles.formInput, multiline && styles.formTextArea]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  keyboardView: {
    flex: 1,
  },

  screen: {
    flex: 1,
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
    backgroundColor: COLORS.bg,
    overflow: 'hidden',
  },

  topWatermark: {
    position: 'absolute',
    top: 0,
    right: -42,
    width: isTinyPhone ? 150 : 205,
    height: isTinyPhone ? 110 : 145,
    backgroundColor: '#E4F9FC',
    borderBottomLeftRadius: 170,
    opacity: 0.88,
  },

  header: {
    height: isTinyPhone ? 66 : 76,
    paddingTop: Platform.OS === 'android' ? 6 : 0,
    paddingHorizontal: H_PAD,
    flexDirection: 'row',
    alignItems: 'center',
  },

  backButton: {
    width: isTinyPhone ? 34 : 40,
    height: isTinyPhone ? 34 : 40,
    borderRadius: 20,
    backgroundColor: COLORS.softTeal,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: isTinyPhone ? 5 : 7,
  },

  logo: {
    flex: 1,
    height: isTinyPhone ? 40 : 48,
    maxWidth: isTinyPhone ? 178 : 238,
  },

  notificationButton: {
    width: isTinyPhone ? 34 : 40,
    height: isTinyPhone ? 34 : 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: isTinyPhone ? 5 : 7,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },

  notificationDot: {
    position: 'absolute',
    top: 6,
    right: 7,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.red,
    borderWidth: 1,
    borderColor: COLORS.white,
  },

  headerAvatar: {
    width: isTinyPhone ? 36 : 42,
    height: isTinyPhone ? 36 : 42,
    borderRadius: isTinyPhone ? 18 : 21,
    borderWidth: 2,
    borderColor: COLORS.white,
    marginLeft: isTinyPhone ? 5 : 8,
    backgroundColor: COLORS.softTeal,
  },

  scrollContent: {
    paddingHorizontal: H_PAD,
    paddingBottom: Platform.OS === 'ios' ? 120 : 108,
  },

  chatScrollContent: {
    paddingHorizontal: H_PAD,
    paddingBottom: Platform.OS === 'ios' ? 92 : 86,
  },

  pageTitle: {
    fontSize: isTinyPhone ? 29 : isSmallPhone ? 34 : 39,
    color: COLORS.primary,
    fontWeight: '900',
    letterSpacing: -0.5,
  },

  pageTitleSmall: {
    fontSize: isTinyPhone ? 25 : isSmallPhone ? 28 : 31,
    color: COLORS.primary,
    fontWeight: '900',
    letterSpacing: -0.35,
  },

  pageSubtitle: {
    marginTop: 5,
    color: COLORS.muted,
    fontSize: isTinyPhone ? 12.5 : isSmallPhone ? 14 : 15,
    lineHeight: isTinyPhone ? 18 : 21,
    fontWeight: '600',
    marginBottom: isTinyPhone ? 16 : 21,
  },

  adminDirectCard: {
    minHeight: 150,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: '#BFEDEA',
    backgroundColor: COLORS.white,
    paddingHorizontal: isTinyPhone ? 12 : 15,
    paddingVertical: isTinyPhone ? 13 : 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 13,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },

  adminIconCircle: {
    width: isTinyPhone ? 72 : 84,
    height: isTinyPhone ? 72 : 84,
    borderRadius: isTinyPhone ? 36 : 42,
    backgroundColor: COLORS.softTeal,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  adminDirectTextBox: {
    flex: 1,
    minWidth: 0,
  },

  adminDirectTitle: {
    color: COLORS.primary,
    fontSize: isTinyPhone ? 17 : 20,
    fontWeight: '900',
  },

  adminDirectText: {
    color: COLORS.muted,
    fontSize: isTinyPhone ? 11.5 : 13,
    lineHeight: isTinyPhone ? 17 : 20,
    fontWeight: '600',
    marginTop: 5,
  },

  adminDirectButton: {
    alignSelf: 'flex-start',
    marginTop: 11,
    minHeight: 36,
    borderRadius: 12,
    backgroundColor: COLORS.teal,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },

  adminDirectButtonText: {
    color: COLORS.white,
    fontSize: isTinyPhone ? 11.5 : 12.8,
    fontWeight: '900',
    marginRight: 6,
  },

  aiCard: {
    minHeight: isTinyPhone ? 138 : isSmallPhone ? 154 : 174,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: isTinyPhone ? 10 : 14,
    paddingVertical: isTinyPhone ? 11 : 15,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 13,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },

  robotCircle: {
    width: isTinyPhone ? 86 : isSmallPhone ? 100 : 118,
    height: isTinyPhone ? 86 : isSmallPhone ? 100 : 118,
    borderRadius: isTinyPhone ? 43 : isSmallPhone ? 50 : 59,
    backgroundColor: COLORS.softTeal,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: isTinyPhone ? 10 : 15,
  },

  sparkleIcon: {
    position: 'absolute',
    top: 9,
    right: 12,
  },

  robotFace: {
    width: isTinyPhone ? 62 : isSmallPhone ? 72 : 84,
    height: isTinyPhone ? 62 : isSmallPhone ? 72 : 84,
    borderRadius: isTinyPhone ? 31 : isSmallPhone ? 36 : 42,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  aiTextBox: {
    flex: 1,
    minWidth: 0,
  },

  aiTitle: {
    color: COLORS.primary,
    fontSize: isTinyPhone ? 17 : isSmallPhone ? 20 : 23,
    fontWeight: '900',
    marginBottom: 6,
  },

  aiText: {
    color: COLORS.muted,
    fontSize: isTinyPhone ? 11.5 : isSmallPhone ? 12.8 : 14,
    lineHeight: isTinyPhone ? 17 : 21,
    fontWeight: '600',
  },

  aiButton: {
    marginTop: isTinyPhone ? 10 : 13,
    height: isTinyPhone ? 38 : 46,
    borderRadius: 12,
    backgroundColor: COLORS.teal,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  aiButtonText: {
    marginLeft: 7,
    color: COLORS.white,
    fontSize: isTinyPhone ? 12.5 : 15,
    fontWeight: '900',
  },

  sectionTitle: {
    marginTop: isTinyPhone ? 20 : 27,
    marginBottom: 9,
    color: COLORS.primary,
    fontSize: isTinyPhone ? 20 : isSmallPhone ? 23 : 27,
    fontWeight: '900',
    letterSpacing: -0.3,
  },

  sectionTitleNoMargin: {
    color: COLORS.primary,
    fontSize: isTinyPhone ? 19 : isSmallPhone ? 22 : 25,
    fontWeight: '900',
    letterSpacing: -0.2,
  },

  sectionHeaderRow: {
    marginTop: isTinyPhone ? 20 : 27,
    marginBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  viewAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  viewAllText: {
    color: COLORS.teal,
    fontSize: isTinyPhone ? 11.5 : 13.5,
    fontWeight: '900',
  },

  listCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: isTinyPhone ? 10 : 13,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },

  optionRow: {
    minHeight: isTinyPhone ? 66 : isSmallPhone ? 76 : 84,
    flexDirection: 'row',
    alignItems: 'center',
  },

  optionBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F7',
  },

  optionIconCircle: {
    width: isTinyPhone ? 42 : isSmallPhone ? 50 : 56,
    height: isTinyPhone ? 42 : isSmallPhone ? 50 : 56,
    borderRadius: isTinyPhone ? 21 : isSmallPhone ? 25 : 28,
    backgroundColor: COLORS.softTeal,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: isTinyPhone ? 10 : 14,
  },

  optionTextBox: {
    flex: 1,
    minWidth: 0,
  },

  optionTitle: {
    color: COLORS.primary,
    fontSize: isTinyPhone ? 14 : isSmallPhone ? 16 : 18,
    fontWeight: '900',
  },

  optionSubtitle: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: isTinyPhone ? 11.2 : isSmallPhone ? 12.5 : 14,
    fontWeight: '600',
  },

  teamCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },

  teamRow: {
    minHeight: isTinyPhone ? 76 : 88,
    paddingHorizontal: isTinyPhone ? 10 : 13,
    flexDirection: 'row',
    alignItems: 'center',
  },

  teamBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F7',
  },

  teamAvatar: {
    width: isTinyPhone ? 46 : 56,
    height: isTinyPhone ? 46 : 56,
    borderRadius: isTinyPhone ? 23 : 28,
    backgroundColor: '#EEF2F7',
    marginRight: isTinyPhone ? 9 : 12,
  },

  teamInfo: {
    flex: 1,
    minWidth: 0,
  },

  teamName: {
    color: COLORS.primary,
    fontSize: isTinyPhone ? 13.5 : isSmallPhone ? 15.5 : 17,
    fontWeight: '900',
  },

  teamRole: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: isTinyPhone ? 10.8 : isSmallPhone ? 12 : 13,
    fontWeight: '600',
  },

  statusPill: {
    marginTop: 5,
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.softGreen,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 5,
    backgroundColor: COLORS.green,
  },

  statusText: {
    fontSize: isTinyPhone ? 9.8 : 11.5,
    fontWeight: '900',
    color: COLORS.green,
  },

  teamActionButton: {
    width: isTinyPhone ? 34 : 40,
    height: isTinyPhone ? 34 : 40,
    borderRadius: isTinyPhone ? 17 : 20,
    backgroundColor: COLORS.softTeal,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: isTinyPhone ? 5 : 7,
  },

  faqRow: {
    minHeight: isTinyPhone ? 58 : 68,
    flexDirection: 'row',
    alignItems: 'center',
  },

  faqBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F7',
  },

  faqIconCircle: {
    width: isTinyPhone ? 35 : 40,
    height: isTinyPhone ? 35 : 40,
    borderRadius: isTinyPhone ? 17.5 : 20,
    backgroundColor: COLORS.softTeal,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  faqText: {
    flex: 1,
    color: COLORS.text,
    fontSize: isTinyPhone ? 12.5 : isSmallPhone ? 14 : 15,
    fontWeight: '700',
  },

  adminNoticeCard: {
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#BFEDEA',
    backgroundColor: '#F2FFFE',
    padding: isTinyPhone ? 11 : 13,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
  },

  adminNoticeIcon: {
    width: isTinyPhone ? 42 : 50,
    height: isTinyPhone ? 42 : 50,
    borderRadius: isTinyPhone ? 21 : 25,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  adminNoticeTitle: {
    color: COLORS.primary,
    fontSize: isTinyPhone ? 14 : 16,
    fontWeight: '900',
  },

  adminNoticeText: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: isTinyPhone ? 11.2 : 12.5,
    lineHeight: isTinyPhone ? 16 : 18,
    fontWeight: '600',
  },

  formCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: isTinyPhone ? 10 : 13,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  formLabelOnly: {
    color: COLORS.primary,
    fontSize: isTinyPhone ? 13 : 14.5,
    fontWeight: '900',
    marginTop: 4,
  },

  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 9,
    marginBottom: 7,
  },

  categoryChip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: '#F8FBFF',
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginRight: 7,
    marginBottom: 7,
  },

  categoryChipActive: {
    backgroundColor: COLORS.teal,
    borderColor: COLORS.teal,
  },

  categoryChipText: {
    color: COLORS.muted,
    fontSize: isTinyPhone ? 10.5 : 11.8,
    fontWeight: '800',
  },

  categoryChipTextActive: {
    color: COLORS.white,
  },

  priorityRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 9,
    marginBottom: 7,
  },

  priorityChip: {
    minHeight: 36,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: '#F8FBFF',
    paddingHorizontal: 11,
    paddingVertical: 8,
    marginRight: 7,
    marginBottom: 7,
    flexDirection: 'row',
    alignItems: 'center',
  },

  priorityChipActive: {
    backgroundColor: COLORS.teal,
    borderColor: COLORS.teal,
  },

  priorityChipUrgent: {
    backgroundColor: COLORS.red,
    borderColor: COLORS.red,
  },

  priorityChipText: {
    marginLeft: 5,
    color: COLORS.muted,
    fontSize: isTinyPhone ? 10.5 : 11.8,
    fontWeight: '800',
  },

  priorityChipTextActive: {
    color: COLORS.white,
  },

  bookingChipScroll: {
    paddingTop: 9,
    paddingBottom: 9,
  },

  bookingChip: {
    maxWidth: 190,
    minHeight: 38,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: '#F8FBFF',
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginRight: 8,
  },

  bookingChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  bookingChipText: {
    color: COLORS.muted,
    fontSize: isTinyPhone ? 10.5 : 11.8,
    fontWeight: '800',
  },

  bookingChipTextActive: {
    color: COLORS.white,
  },

  formInputRow: {
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F7',
    paddingVertical: 11,
  },

  formInputLast: {
    borderBottomWidth: 0,
  },

  inputLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  inputLabel: {
    color: COLORS.primary,
    fontSize: isTinyPhone ? 12 : 13.5,
    fontWeight: '900',
    marginLeft: 6,
  },

  formInput: {
    minHeight: isTinyPhone ? 40 : 45,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: '#F8FBFF',
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 10 : 7,
    color: COLORS.text,
    fontSize: isTinyPhone ? 12.5 : 14.2,
    fontWeight: '700',
  },

  formTextArea: {
    minHeight: isTinyPhone ? 104 : 120,
    paddingTop: 11,
    textAlignVertical: 'top',
  },

  customerInfoCard: {
    marginTop: 13,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#CFE1FF',
    backgroundColor: '#F3F8FF',
    padding: isTinyPhone ? 11 : 13,
  },

  customerInfoTitle: {
    color: COLORS.primary,
    fontSize: isTinyPhone ? 13 : 14.5,
    fontWeight: '900',
    marginBottom: 6,
  },

  infoLine: {
    minHeight: 34,
    borderTopWidth: 1,
    borderTopColor: 'rgba(6,45,103,0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  infoLineLabel: {
    color: COLORS.muted,
    fontSize: isTinyPhone ? 11.2 : 12.5,
    fontWeight: '800',
  },

  infoLineValue: {
    maxWidth: '60%',
    color: COLORS.primary,
    fontSize: isTinyPhone ? 11.5 : 13,
    fontWeight: '900',
    textAlign: 'right',
  },

  ticketInfoCard: {
    width: '100%',
    marginTop: 14,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#BFE8C9',
    paddingHorizontal: 12,
  },

  primaryButton: {
    marginTop: 16,
    minHeight: isTinyPhone ? 46 : 52,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  primaryButtonText: {
    color: COLORS.white,
    fontSize: isTinyPhone ? 12.8 : 14.8,
    fontWeight: '900',
    marginLeft: 8,
  },

  secondaryButton: {
    marginTop: 12,
    minHeight: isTinyPhone ? 44 : 48,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.teal,
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  secondaryButtonText: {
    color: COLORS.teal,
    fontSize: isTinyPhone ? 12.8 : 14.2,
    fontWeight: '900',
    marginLeft: 8,
  },

  successCard: {
    borderRadius: 21,
    borderWidth: 1,
    borderColor: '#BFE8C9',
    backgroundColor: '#F4FFF7',
    paddingHorizontal: isTinyPhone ? 14 : 20,
    paddingVertical: isTinyPhone ? 22 : 28,
    alignItems: 'center',
  },

  successIconCircle: {
    width: isTinyPhone ? 70 : 86,
    height: isTinyPhone ? 70 : 86,
    borderRadius: isTinyPhone ? 35 : 43,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },

  successTitle: {
    color: COLORS.green,
    fontSize: isTinyPhone ? 18 : 23,
    fontWeight: '900',
    textAlign: 'center',
  },

  successText: {
    color: COLORS.text,
    fontSize: isTinyPhone ? 12.2 : 14,
    lineHeight: isTinyPhone ? 18 : 21,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 8,
  },

  chatHeroCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    padding: isTinyPhone ? 10 : 13,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  chatRobotCircle: {
    width: isTinyPhone ? 54 : 68,
    height: isTinyPhone ? 54 : 68,
    borderRadius: isTinyPhone ? 27 : 34,
    backgroundColor: COLORS.softTeal,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  chatHeroTextBox: {
    flex: 1,
    minWidth: 0,
  },

  chatHeroTitle: {
    color: COLORS.primary,
    fontSize: isTinyPhone ? 16 : 20,
    fontWeight: '900',
  },

  chatHeroSubtitle: {
    color: COLORS.muted,
    fontSize: isTinyPhone ? 11.5 : 13,
    lineHeight: isTinyPhone ? 17 : 20,
    fontWeight: '600',
    marginTop: 4,
  },

  adminMiniButton: {
    alignSelf: 'flex-start',
    marginBottom: 10,
    minHeight: 38,
    borderRadius: 999,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 13,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
  },

  adminMiniButtonText: {
    marginLeft: 6,
    color: COLORS.white,
    fontSize: isTinyPhone ? 11.5 : 12.8,
    fontWeight: '900',
  },

  quickQuestionWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },

  quickQuestionChip: {
    borderRadius: 999,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: isTinyPhone ? 9 : 11,
    paddingVertical: isTinyPhone ? 7 : 8,
    marginRight: 7,
    marginBottom: 7,
  },

  quickQuestionText: {
    color: COLORS.teal,
    fontSize: isTinyPhone ? 10.8 : 12.5,
    fontWeight: '800',
  },

  messageWrap: {
    alignSelf: 'flex-start',
    maxWidth: '86%',
    marginBottom: 10,
  },

  messageWrapUser: {
    alignSelf: 'flex-end',
  },

  messageBubble: {
    borderRadius: 17,
    paddingHorizontal: 13,
    paddingVertical: 10,
  },

  agentBubble: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  userBubble: {
    backgroundColor: COLORS.teal,
  },

  messageText: {
    color: COLORS.text,
    fontSize: isTinyPhone ? 12 : 13.8,
    lineHeight: isTinyPhone ? 17 : 20,
    fontWeight: '600',
  },

  userMessageText: {
    color: COLORS.white,
  },

  chatInputBar: {
    position: 'absolute',
    left: H_PAD,
    right: H_PAD,
    bottom: Platform.OS === 'ios' ? 14 : 10,
    height: isTinyPhone ? 50 : 56,
    borderRadius: 18,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 13,
    paddingRight: 7,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 11,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },

  chatInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: isTinyPhone ? 12.8 : 14.2,
    fontWeight: '600',
  },

  sendButton: {
    width: isTinyPhone ? 38 : 44,
    height: isTinyPhone ? 38 : 44,
    borderRadius: isTinyPhone ? 19 : 22,
    backgroundColor: COLORS.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },

  agentCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    padding: isTinyPhone ? 10 : 13,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  agentAvatar: {
    width: isTinyPhone ? 52 : 62,
    height: isTinyPhone ? 52 : 62,
    borderRadius: isTinyPhone ? 26 : 31,
    marginRight: 11,
  },

  agentInfo: {
    flex: 1,
    minWidth: 0,
  },

  agentName: {
    color: COLORS.primary,
    fontSize: isTinyPhone ? 14.5 : 17.5,
    fontWeight: '900',
  },

  agentRole: {
    color: COLORS.muted,
    fontSize: isTinyPhone ? 11 : 13,
    fontWeight: '600',
    marginTop: 3,
  },

  onlinePill: {
    marginTop: 6,
    alignSelf: 'flex-start',
    borderRadius: 999,
    backgroundColor: COLORS.softGreen,
    paddingHorizontal: 9,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },

  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.green,
    marginRight: 5,
  },

  onlineText: {
    color: COLORS.green,
    fontSize: isTinyPhone ? 10.5 : 11.5,
    fontWeight: '900',
  },

  agentCallButton: {
    width: isTinyPhone ? 39 : 44,
    height: isTinyPhone ? 39 : 44,
    borderRadius: isTinyPhone ? 19.5 : 22,
    backgroundColor: COLORS.softTeal,
    alignItems: 'center',
    justifyContent: 'center',
  },

  callHeroCard: {
    borderRadius: 21,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: isTinyPhone ? 14 : 20,
    paddingVertical: isTinyPhone ? 20 : 26,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 11,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },

  callIconCircle: {
    width: isTinyPhone ? 70 : 86,
    height: isTinyPhone ? 70 : 86,
    borderRadius: isTinyPhone ? 35 : 43,
    backgroundColor: COLORS.softTeal,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },

  callTitle: {
    color: COLORS.primary,
    fontSize: isTinyPhone ? 18 : 22,
    fontWeight: '900',
    textAlign: 'center',
  },

  callText: {
    color: COLORS.muted,
    fontSize: isTinyPhone ? 12.2 : 14,
    lineHeight: isTinyPhone ? 18 : 21,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 14,
  },

  contactCard: {
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    padding: isTinyPhone ? 10 : 13,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 11,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },

  contactAvatar: {
    width: isTinyPhone ? 46 : 56,
    height: isTinyPhone ? 46 : 56,
    borderRadius: isTinyPhone ? 23 : 28,
    marginRight: 10,
  },

  contactInfo: {
    flex: 1,
    minWidth: 0,
  },

  contactName: {
    color: COLORS.primary,
    fontSize: isTinyPhone ? 13.5 : 16,
    fontWeight: '900',
  },

  contactRole: {
    color: COLORS.muted,
    fontSize: isTinyPhone ? 10.5 : 12.5,
    fontWeight: '700',
    marginTop: 3,
  },

  contactTime: {
    color: COLORS.lightMuted,
    fontSize: isTinyPhone ? 9.8 : 11.5,
    fontWeight: '700',
    marginTop: 4,
  },

  contactActionButton: {
    width: isTinyPhone ? 34 : 39,
    height: isTinyPhone ? 34 : 39,
    borderRadius: isTinyPhone ? 17 : 19.5,
    backgroundColor: COLORS.softTeal,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },

  noteCard: {
    marginTop: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#CDEEEB',
    backgroundColor: '#F2FFFE',
    padding: isTinyPhone ? 11 : 13,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  noteText: {
    flex: 1,
    color: COLORS.text,
    fontSize: isTinyPhone ? 11.8 : 13.2,
    lineHeight: isTinyPhone ? 17 : 20,
    fontWeight: '600',
    marginLeft: 9,
  },

  faqDetailCard: {
    borderRadius: 21,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: isTinyPhone ? 14 : 20,
    paddingVertical: isTinyPhone ? 20 : 26,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 11,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },

  faqDetailIcon: {
    width: isTinyPhone ? 64 : 78,
    height: isTinyPhone ? 64 : 78,
    borderRadius: isTinyPhone ? 32 : 39,
    backgroundColor: COLORS.softTeal,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  faqDetailQuestion: {
    color: COLORS.primary,
    fontSize: isTinyPhone ? 17 : 21,
    lineHeight: isTinyPhone ? 22 : 27,
    fontWeight: '900',
    textAlign: 'center',
  },

  faqDetailAnswer: {
    color: COLORS.muted,
    fontSize: isTinyPhone ? 12.2 : 14.2,
    lineHeight: isTinyPhone ? 19 : 22,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 12,
  },

  toast: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 92,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 50,
  },

  toastText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '800',
  },
});