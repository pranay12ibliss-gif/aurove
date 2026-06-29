

import React, { useCallback, useMemo, useState } from 'react';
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
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import CustomerBottomNavigation from '../../navigation/CustomerBottomNavigation';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const isTinyPhone = SCREEN_WIDTH <= 340;
const isSmallPhone = SCREEN_WIDTH <= 375;

const VIEWER_IMAGE_HEIGHT = Math.max(
  isTinyPhone ? 360 : 410,
  SCREEN_HEIGHT - (isTinyPhone ? 255 : 285)
);

const COLORS = {
  primary: '#062D67',
  teal: '#008D95',
  green: '#149846',
  text: '#0A2A5E',
  muted: '#5D6B86',
  lightMuted: '#8792A8',
  border: '#E7ECF3',
  white: '#FFFFFF',
  bg: '#F7FAFF',
  danger: '#E92014',
  blue: '#0A4D8F',
  softBlue: '#EEF6FF',
  softGreen: '#E9F8ED',
  softTeal: '#EAF9F8',
  orange: '#EF5A24',
  card: '#FFFFFF',
};

const LOGO = require('../../assets/images/homelogo.png');

const smallProfileImage =
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=160&q=80';

const fallbackPreview =
  'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1200&q=80';

const DEFAULT_BOOKING = {
  id: 'BK-2024-000123',
  projectName: 'Aurov Green Vista',
  bookingDate: '12 May 2024',
  status: 'Confirmed',
  documents: [
    {
      id: 'doc-1',
      title: 'Booking Confirmation',
      subtitle: 'Confirmation of your booking',
      type: 'PDF',
      size: '245 KB',
      color: '#D71920',
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      previewImage:
        'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'doc-2',
      title: 'Payment Receipt',
      subtitle: 'Receipt for payment made',
      type: 'PDF',
      size: '198 KB',
      color: '#159447',
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      previewImage:
        'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'doc-3',
      title: 'Agreement',
      subtitle: 'Sale agreement document',
      type: 'DOC',
      size: '320 KB',
      color: '#0A63C7',
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      previewImage:
        'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'doc-4',
      title: 'Floor Plan',
      subtitle: 'Unit floor plan',
      type: 'JPG',
      size: '512 KB',
      color: '#EF5A24',
      url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      previewImage:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    },
  ],
};

let SAVED_DOCUMENTS_STORE = [];

const getDocumentPreviewImage = document => {
  if (!document) return fallbackPreview;

  const image =
    document.previewImage ||
    document.image ||
    document.imageUrl ||
    document.documentImage ||
    document.fileImage;

  if (image) return image;

  const url = document.url || document.fileUrl || document.documentUrl || '';
  const lowerUrl = String(url).toLowerCase();

  if (
    lowerUrl.endsWith('.jpg') ||
    lowerUrl.endsWith('.jpeg') ||
    lowerUrl.endsWith('.png') ||
    lowerUrl.endsWith('.webp')
  ) {
    return url;
  }

  return fallbackPreview;
};

const getDocumentUrl = document => {
  return document?.url || document?.fileUrl || document?.documentUrl || '';
};


const getDocumentPermission = document =>
  document?.permission ||
  document?.accessPermission ||
  (document?.canDownload ? 'Download Allowed' : 'View Only');

const canDownloadDocument = document => getDocumentPermission(document) === 'Download Allowed';

const getBookingId = booking => {
  return booking?.id || DEFAULT_BOOKING.id;
};

const makeSavedKey = (document, booking) => {
  const bookingId = getBookingId(booking);
  const documentId = document?.id || document?.title || 'document';
  return `${bookingId}_${documentId}`;
};

const getSavedDocuments = () => {
  return [...SAVED_DOCUMENTS_STORE];
};

const isDocumentSaved = (document, booking) => {
  const savedKey = makeSavedKey(document, booking);
  return SAVED_DOCUMENTS_STORE.some(item => item.savedKey === savedKey);
};

const getSavedKeysForBooking = booking => {
  const bookingId = getBookingId(booking);

  return SAVED_DOCUMENTS_STORE.filter(item => item.bookingId === bookingId).map(
    item => item.savedKey
  );
};

const saveDocumentToStore = (document, booking) => {
  const savedKey = makeSavedKey(document, booking);
  const bookingId = getBookingId(booking);

  const savedItem = {
    ...document,
    savedKey,
    bookingId,
    savedAt: new Date().toISOString(),
    booking: {
      id: booking?.id || DEFAULT_BOOKING.id,
      projectName: booking?.projectName || DEFAULT_BOOKING.projectName,
      bookingDate: booking?.bookingDate || DEFAULT_BOOKING.bookingDate,
      status: booking?.status || DEFAULT_BOOKING.status,
    },
  };

  const alreadySaved = SAVED_DOCUMENTS_STORE.some(item => item.savedKey === savedKey);

  if (!alreadySaved) {
    SAVED_DOCUMENTS_STORE = [savedItem, ...SAVED_DOCUMENTS_STORE];
  }

  return savedItem;
};

const removeDocumentFromStore = savedKey => {
  SAVED_DOCUMENTS_STORE = SAVED_DOCUMENTS_STORE.filter(item => item.savedKey !== savedKey);
};

const openDownloadLink = async (document, showMessage) => {
  const url = getDocumentUrl(document);

  if (!url) {
    showMessage('Document is not uploaded yet');
    return;
  }

  try {
    const canOpen = await Linking.canOpenURL(url);

    if (canOpen) {
      await Linking.openURL(url);
      showMessage('Document opened');
    } else {
      showMessage('Unable to download this document');
    }
  } catch (error) {
    showMessage('Unable to download this document');
  }
};

export default function BookingDocumentsScreen({ navigation, route }) {
  const [savedDocs, setSavedDocs] = useState([]);
  const [message, setMessage] = useState('');

  const booking = route?.params?.booking || DEFAULT_BOOKING;

  const documents = useMemo(() => {
    if (Array.isArray(booking?.documents) && booking.documents.length > 0) {
      return booking.documents;
    }

    return DEFAULT_BOOKING.documents;
  }, [booking]);

  useFocusEffect(
    useCallback(() => {
      setSavedDocs(getSavedKeysForBooking(booking));
    }, [booking])
  );

  const showMessage = text => {
    setMessage(text);
    setTimeout(() => setMessage(''), 1800);
  };

  const goBack = () => {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
    } else {
      navigation?.navigate?.('MyBookingsScreen');
    }
  };

  const openDocumentView = document => {
    navigation?.navigate?.('BookingDocumentViewScreen', {
      document,
      booking,
      saved: isDocumentSaved(document, booking),
    });
  };

  const downloadDocument = async document => {
    if (!canDownloadDocument(document)) {
      showMessage('This document is View Only. Download is not allowed.');
      return;
    }

    await openDownloadLink(document, showMessage);
  };

  const toggleSave = document => {
    if (!canDownloadDocument(document)) {
      showMessage('This document is View Only. Saving/download is not allowed.');
      return;
    }

    const savedKey = makeSavedKey(document, booking);
    const alreadySaved = isDocumentSaved(document, booking);

    if (alreadySaved) {
      removeDocumentFromStore(savedKey);
      showMessage('Removed from saved documents');
    } else {
      saveDocumentToStore(document, booking);
      showMessage('Document saved');
    }

    setSavedDocs(getSavedKeysForBooking(booking));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.screen}>
        <View pointerEvents="none" style={styles.topWatermark} />

        <View style={styles.header}>
          <TouchableOpacity activeOpacity={0.75} onPress={goBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={isTinyPhone ? 23 : 26} color={COLORS.teal} />
          </TouchableOpacity>

          <Image source={LOGO} style={styles.logo} resizeMode="contain" />

          <Image source={{ uri: smallProfileImage }} style={styles.headerAvatar} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <Text style={styles.pageTitle}>Booking Documents</Text>
          <Text style={styles.pageSubtitle}>
            View documents uploaded by Operations Head. Download/share is available only when permission is Download Allowed.
          </Text>

          <View style={styles.bookingCard}>
            <View style={styles.cardHeader}>
              <View style={styles.headerIconBox}>
                <Ionicons name="calendar" size={isTinyPhone ? 20 : 23} color={COLORS.blue} />
              </View>

              <View style={styles.cardHeaderTextBox}>
                <Text style={styles.cardHeaderTitle}>Booking Details</Text>
                <Text style={styles.cardHeaderSubTitle} numberOfLines={1}>
                  {booking?.projectName || 'Aurov Green Vista'}
                </Text>
              </View>
            </View>

            <DetailRow
              icon="ticket-outline"
              label="Booking ID"
              value={booking?.id || 'BK-2024-000123'}
            />

            <DetailRow
              icon="business-outline"
              label="Project Name"
              value={booking?.projectName || 'Aurov Green Vista'}
            />

            <DetailRow
              icon="calendar-outline"
              label="Booking Date"
              value={booking?.bookingDate || '12 May 2024'}
            />

            <View style={[styles.detailRow, styles.noBorder]}>
              <View style={styles.detailLeft}>
                <Ionicons
                  name="checkmark-circle-outline"
                  size={isTinyPhone ? 20 : 22}
                  color={COLORS.text}
                />
                <Text style={styles.detailLabel}>Status</Text>
              </View>

              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>{booking?.status || 'Confirmed'}</Text>
              </View>
            </View>
          </View>

          <View style={styles.sectionHeadingRow}>
            <View>
              <Text style={styles.sectionTitle}>Documents</Text>
              <Text style={styles.sectionSubtitle}>{documents.length} files uploaded</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.savedShortcut}
              onPress={() => navigation?.navigate?.('SaveDocumentsScreen')}
            >
              <Ionicons name="bookmark" size={15} color={COLORS.teal} />
              <Text style={styles.savedShortcutText}>Saved</Text>
            </TouchableOpacity>
          </View>

          {documents.map(document => {
            const savedKey = makeSavedKey(document, booking);

            return (
              <DocumentCard
                key={document.id}
                document={document}
                saved={savedDocs.includes(savedKey)}
                onView={() => openDocumentView(document)}
                onDownload={() => downloadDocument(document)}
                onSave={() => toggleSave(document)}
              />
            );
          })}

          <View style={styles.infoBox}>
            <View style={styles.infoIconCircle}>
              <Ionicons name="information-circle-outline" size={24} color={COLORS.blue} />
            </View>

            <Text style={styles.infoText}>
              If any document is missing or unclear, please contact the support team.
            </Text>
          </View>

          <View style={styles.secureBox}>
            <View style={styles.secureIconCircle}>
              <Ionicons name="shield-checkmark" size={28} color={COLORS.green} />
            </View>

            <View style={styles.secureTextBox}>
              <Text style={styles.secureTitle}>Secure & Verified</Text>
              <Text style={styles.secureSubtitle}>
                These booking documents are uploaded and verified by admin.
              </Text>
            </View>
          </View>
        </ScrollView>

        <CustomerBottomNavigation navigation={navigation} activeTab="Bookings" />

        {message ? (
          <View style={styles.toast}>
            <Text style={styles.toastText}>{message}</Text>
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

export function BookingDocumentViewScreen({ navigation, route }) {
  const [saved, setSaved] = useState(Boolean(route?.params?.saved));
  const [message, setMessage] = useState('');

  const document = route?.params?.document || DEFAULT_BOOKING.documents[0];
  const booking = route?.params?.booking || DEFAULT_BOOKING;

  const previewImage = getDocumentPreviewImage(document);

  useFocusEffect(
    useCallback(() => {
      setSaved(isDocumentSaved(document, booking));
    }, [document, booking])
  );

  const showMessage = text => {
    setMessage(text);
    setTimeout(() => setMessage(''), 1800);
  };

  const goBack = () => {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
    } else {
      navigation?.navigate?.('BookingDocumentsScreen', { booking });
    }
  };

  const toggleSave = () => {
    if (!canDownloadDocument(document)) {
      showMessage('This document is View Only. Saving/download is not allowed.');
      return;
    }

    const savedKey = makeSavedKey(document, booking);
    const alreadySaved = isDocumentSaved(document, booking);

    if (alreadySaved) {
      removeDocumentFromStore(savedKey);
      setSaved(false);
      showMessage('Removed from saved documents');
    } else {
      saveDocumentToStore(document, booking);
      setSaved(true);
      showMessage('Document saved');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.screen}>
        <View pointerEvents="none" style={styles.topWatermark} />

        <View style={styles.header}>
          <TouchableOpacity activeOpacity={0.75} onPress={goBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={isTinyPhone ? 23 : 26} color={COLORS.teal} />
          </TouchableOpacity>

          <Image source={LOGO} style={styles.logo} resizeMode="contain" />

          <TouchableOpacity activeOpacity={0.78} style={styles.headerSaveButton} onPress={toggleSave}>
            <Ionicons
              name={saved ? 'bookmark' : 'bookmark-outline'}
              size={22}
              color={saved ? COLORS.green : COLORS.primary}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.viewerContent}>
          <View style={styles.viewerInfoRow}>
            <View style={[styles.viewerFileIcon, { backgroundColor: document?.color || COLORS.blue }]}>
              <Ionicons name="document-text-outline" size={22} color={COLORS.white} />
            </View>

            <View style={styles.viewerDocInfo}>
              <Text style={styles.viewerDocTitle} numberOfLines={1}>
                {document?.title || 'Booking Document'}
              </Text>

              <Text style={styles.viewerDocMeta} numberOfLines={1}>
                {document?.type || 'FILE'} • {document?.size || '0 KB'}
              </Text>
            </View>

            <View style={styles.viewerStatusBadge}>
              <Text style={styles.viewerStatusText}>{booking?.status || 'Confirmed'}</Text>
            </View>
          </View>

          <View style={styles.fullImageViewerBox}>
            <Image source={{ uri: previewImage }} style={styles.fullDocumentImage} resizeMode="contain" />

            <View style={styles.previewOverlay}>
              <View style={styles.previewOverlayBadge}>
                <Ionicons name="eye-outline" size={16} color={COLORS.white} />
                <Text style={styles.previewOverlayText}>Full Preview</Text>
              </View>
            </View>
          </View>

          <View style={styles.viewerBottomCard}>
            <View style={styles.viewerBottomRow}>
              <Ionicons name="ticket-outline" size={17} color={COLORS.teal} />
              <Text style={styles.viewerBottomText} numberOfLines={1}>
                {booking?.id || 'BK-2024-000123'} • {booking?.projectName || 'Aurov Green Vista'}
              </Text>
            </View>

            <Text style={styles.viewerHelpText}>
              Full document image is shown inside this screen. Bookmark/save is available only when Operations allowed download.
            </Text>
          </View>
        </View>

        <CustomerBottomNavigation navigation={navigation} activeTab="Bookings" />

        {message ? (
          <View style={styles.toast}>
            <Text style={styles.toastText}>{message}</Text>
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

export function SaveDocumentsScreen({ navigation }) {
  const [savedDocuments, setSavedDocuments] = useState(getSavedDocuments());
  const [message, setMessage] = useState('');

  useFocusEffect(
    useCallback(() => {
      setSavedDocuments(getSavedDocuments());
    }, [])
  );

  const showMessage = text => {
    setMessage(text);
    setTimeout(() => setMessage(''), 1800);
  };

  const goBack = () => {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
    } else {
      navigation?.navigate?.('BookingDocumentsScreen');
    }
  };

  const openDocumentView = item => {
    navigation?.navigate?.('BookingDocumentViewScreen', {
      document: item,
      booking: item.booking,
      saved: true,
    });
  };

  const downloadDocument = async item => {
    if (!canDownloadDocument(item)) {
      showMessage('This document is View Only. Download is not allowed.');
      return;
    }

    await openDownloadLink(item, showMessage);
  };

  const removeSavedDocument = item => {
    removeDocumentFromStore(item.savedKey);
    setSavedDocuments(getSavedDocuments());
    showMessage('Removed from saved documents');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View style={styles.screen}>
        <View pointerEvents="none" style={styles.topWatermark} />

        <View style={styles.header}>
          <TouchableOpacity activeOpacity={0.75} onPress={goBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={isTinyPhone ? 23 : 26} color={COLORS.teal} />
          </TouchableOpacity>

          <Image source={LOGO} style={styles.logo} resizeMode="contain" />

          <Image source={{ uri: smallProfileImage }} style={styles.headerAvatar} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <View style={styles.savedTopRow}>
            <View>
              <Text style={styles.pageTitle}>Saved Documents</Text>
              <Text style={styles.pageSubtitle}>
                Your saved booking documents will appear here.
              </Text>
            </View>

            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>{savedDocuments.length}</Text>
            </View>
          </View>

          {savedDocuments.length === 0 ? (
            <View style={styles.emptyBox}>
              <View style={styles.emptyIconCircle}>
                <Ionicons name="bookmark-outline" size={38} color={COLORS.teal} />
              </View>

              <Text style={styles.emptyTitle}>No saved documents</Text>
              <Text style={styles.emptySubtitle}>
                Go to booking documents and tap Save. Saved files will show here automatically.
              </Text>

              <TouchableOpacity
                activeOpacity={0.82}
                style={styles.goDocumentsButton}
                onPress={() => navigation?.navigate?.('BookingDocumentsScreen')}
              >
                <Ionicons name="document-text-outline" size={18} color={COLORS.white} />
                <Text style={styles.goDocumentsButtonText}>Go to Documents</Text>
              </TouchableOpacity>
            </View>
          ) : (
            savedDocuments.map(item => (
              <SavedDocumentCard
                key={item.savedKey}
                document={item}
                onView={() => openDocumentView(item)}
                onDownload={() => downloadDocument(item)}
                onRemove={() => removeSavedDocument(item)}
              />
            ))
          )}
        </ScrollView>

        <CustomerBottomNavigation navigation={navigation} activeTab="Bookings" />

        {message ? (
          <View style={styles.toast}>
            <Text style={styles.toastText}>{message}</Text>
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

export const SavedDocumentsScreen = SaveDocumentsScreen;

function DetailRow({ icon, label, value }) {
  return (
    <View style={styles.detailRow}>
      <View style={styles.detailLeft}>
        <Ionicons name={icon} size={isTinyPhone ? 20 : 22} color={COLORS.text} />
        <Text style={styles.detailLabel}>{label}</Text>
      </View>

      <Text style={styles.detailValue} numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}

function DocumentCard({ document, saved, onView, onDownload, onSave }) {
  const fileColor = document?.color || COLORS.blue;
  const previewImage = getDocumentPreviewImage(document);
  const permission = getDocumentPermission(document);
  const downloadAllowed = canDownloadDocument(document);

  return (
    <View style={styles.documentCard}>
      <View style={styles.documentTopRow}>
        <Image source={{ uri: previewImage }} style={styles.documentThumb} resizeMode="cover" />

        <View style={styles.documentInfo}>
          <View style={styles.documentTitleRow}>
            <Text style={styles.documentTitle} numberOfLines={1}>
              {document?.title || 'Booking Document'}
            </Text>

            <View style={[styles.typeSmallBadge, { backgroundColor: fileColor }]}>
              <Text style={styles.typeSmallBadgeText}>{document?.type || 'FILE'}</Text>
            </View>
          </View>

          <Text style={styles.documentSubtitle} numberOfLines={1}>
            {document?.subtitle || 'Uploaded booking document'}
          </Text>

          <View style={styles.documentMetaRow}>
            <Ionicons name="document-text-outline" size={14} color={COLORS.lightMuted} />
            <Text style={styles.documentMeta} numberOfLines={1}>
              {document?.type || 'FILE'} • {document?.size || '0 KB'} • {permission}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.documentActions}>
        <ActionButton icon="eye" label="View" color={COLORS.blue} bg="#EEF5FF" onPress={onView} />

        {downloadAllowed ? (
          <>
            <ActionButton
              icon="download-outline"
              label="Download"
              color={COLORS.teal}
              bg="#EAF9F8"
              onPress={onDownload}
            />

            <ActionButton
              icon={saved ? 'bookmark' : 'bookmark-outline'}
              label={saved ? 'Saved' : 'Save'}
              color={saved ? COLORS.green : COLORS.text}
              bg={saved ? '#E9F8ED' : '#F4F6FB'}
              onPress={onSave}
            />
          </>
        ) : (
          <ActionButton
            icon="lock-closed-outline"
            label="View Only"
            color={COLORS.orange}
            bg="#FFF4DE"
            onPress={onView}
          />
        )}
      </View>
    </View>
  );
}

function SavedDocumentCard({ document, onView, onDownload, onRemove }) {
  const fileColor = document?.color || COLORS.blue;
  const previewImage = getDocumentPreviewImage(document);

  return (
    <View style={styles.documentCard}>
      <View style={styles.documentTopRow}>
        <Image source={{ uri: previewImage }} style={styles.documentThumb} resizeMode="cover" />

        <View style={styles.documentInfo}>
          <View style={styles.documentTitleRow}>
            <Text style={styles.documentTitle} numberOfLines={1}>
              {document?.title || 'Saved Document'}
            </Text>

            <View style={[styles.typeSmallBadge, { backgroundColor: fileColor }]}>
              <Text style={styles.typeSmallBadgeText}>{document?.type || 'FILE'}</Text>
            </View>
          </View>

          <Text style={styles.documentSubtitle} numberOfLines={1}>
            {document?.booking?.projectName || 'Booking Project'}
          </Text>

          <View style={styles.documentMetaRow}>
            <Ionicons name="ticket-outline" size={14} color={COLORS.lightMuted} />
            <Text style={styles.documentMeta} numberOfLines={1}>
              {document?.booking?.id || 'Booking ID'} • {document?.size || '0 KB'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.documentActions}>
        <ActionButton icon="eye" label="View" color={COLORS.blue} bg="#EEF5FF" onPress={onView} />

        <ActionButton
          icon="download-outline"
          label="Download"
          color={COLORS.teal}
          bg="#EAF9F8"
          onPress={onDownload}
        />

        <ActionButton
          icon="trash-outline"
          label="Remove"
          color={COLORS.danger}
          bg="#FFF1F1"
          onPress={onRemove}
        />
      </View>
    </View>
  );
}

function ActionButton({ icon, label, color, bg, onPress }) {
  return (
    <TouchableOpacity activeOpacity={0.78} style={styles.actionButton} onPress={onPress}>
      <View style={[styles.actionIconCircle, { backgroundColor: bg }]}>
        <Ionicons name={icon} size={isTinyPhone ? 17 : 19} color={color} />
      </View>

      <Text style={[styles.actionLabel, { color }]} numberOfLines={1}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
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
    right: -38,
    width: isTinyPhone ? 155 : 210,
    height: isTinyPhone ? 105 : 142,
    backgroundColor: '#E4F9FC',
    borderBottomLeftRadius: 180,
    opacity: 0.9,
  },

  header: {
    height: isTinyPhone ? 68 : 78,
    paddingTop: Platform.OS === 'android' ? 6 : 0,
    paddingHorizontal: isTinyPhone ? 12 : isSmallPhone ? 15 : 18,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F3F8',
  },

  backButton: {
    width: isTinyPhone ? 34 : 38,
    height: isTinyPhone ? 34 : 38,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: isTinyPhone ? 4 : 7,
    backgroundColor: '#F3FAFB',
  },

  logo: {
    flex: 1,
    height: isTinyPhone ? 40 : 50,
    maxWidth: isTinyPhone ? 185 : 245,
  },

  headerAvatar: {
    width: isTinyPhone ? 38 : 44,
    height: isTinyPhone ? 38 : 44,
    borderRadius: isTinyPhone ? 19 : 22,
    borderWidth: 2,
    borderColor: COLORS.white,
    marginLeft: 8,
  },

  headerSaveButton: {
    width: isTinyPhone ? 38 : 44,
    height: isTinyPhone ? 38 : 44,
    borderRadius: isTinyPhone ? 19 : 22,
    backgroundColor: '#F4F8FF',
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },

  scrollContent: {
    paddingHorizontal: isTinyPhone ? 12 : isSmallPhone ? 14 : 18,
    paddingTop: isTinyPhone ? 14 : 18,
    paddingBottom: 110,
  },

  pageTitle: {
    fontSize: isTinyPhone ? 22 : isSmallPhone ? 25 : 28,
    color: COLORS.primary,
    fontWeight: '900',
  },

  pageSubtitle: {
    fontSize: isTinyPhone ? 12.5 : 14,
    lineHeight: isTinyPhone ? 18 : 21,
    color: COLORS.muted,
    fontWeight: '600',
    marginTop: 7,
    marginBottom: isTinyPhone ? 14 : 18,
  },

  bookingCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    paddingHorizontal: isTinyPhone ? 11 : 14,
    paddingVertical: isTinyPhone ? 11 : 14,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: isTinyPhone ? 10 : 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  headerIconBox: {
    width: isTinyPhone ? 38 : 44,
    height: isTinyPhone ? 38 : 44,
    borderRadius: isTinyPhone ? 19 : 22,
    backgroundColor: COLORS.softBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: isTinyPhone ? 9 : 11,
  },

  cardHeaderTextBox: {
    flex: 1,
    minWidth: 0,
  },

  cardHeaderTitle: {
    fontSize: isTinyPhone ? 16 : isSmallPhone ? 18 : 20,
    color: COLORS.primary,
    fontWeight: '900',
  },

  cardHeaderSubTitle: {
    fontSize: isTinyPhone ? 11.5 : 13,
    color: COLORS.muted,
    fontWeight: '600',
    marginTop: 3,
  },

  detailRow: {
    minHeight: isTinyPhone ? 46 : 52,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  noBorder: {
    borderBottomWidth: 0,
  },

  detailLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minWidth: 0,
  },

  detailLabel: {
    marginLeft: isTinyPhone ? 9 : 11,
    fontSize: isTinyPhone ? 12.5 : 14,
    color: COLORS.primary,
    fontWeight: '800',
  },

  detailValue: {
    maxWidth: '52%',
    fontSize: isTinyPhone ? 11.5 : 13,
    color: COLORS.text,
    fontWeight: '700',
    textAlign: 'right',
  },

  statusBadge: {
    backgroundColor: COLORS.softGreen,
    borderRadius: 9,
    paddingHorizontal: isTinyPhone ? 9 : 12,
    paddingVertical: isTinyPhone ? 5 : 7,
  },

  statusText: {
    color: COLORS.green,
    fontSize: isTinyPhone ? 11.5 : 13,
    fontWeight: '900',
  },

  sectionHeadingRow: {
    marginTop: isTinyPhone ? 21 : 25,
    marginBottom: isTinyPhone ? 10 : 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  sectionTitle: {
    fontSize: isTinyPhone ? 19 : isSmallPhone ? 21 : 23,
    color: COLORS.primary,
    fontWeight: '900',
  },

  sectionSubtitle: {
    fontSize: isTinyPhone ? 11.5 : 13,
    color: COLORS.muted,
    fontWeight: '700',
    marginTop: 3,
  },

  countBadge: {
    minWidth: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.softTeal,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },

  countBadgeText: {
    color: COLORS.teal,
    fontSize: 15,
    fontWeight: '900',
  },

  savedShortcut: {
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.softTeal,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
  },

  savedShortcutText: {
    color: COLORS.teal,
    fontSize: 12.5,
    fontWeight: '900',
    marginLeft: 5,
  },

  documentCard: {
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    padding: isTinyPhone ? 10 : 12,
    marginBottom: isTinyPhone ? 10 : 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  documentTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  documentThumb: {
    width: isTinyPhone ? 54 : 62,
    height: isTinyPhone ? 54 : 62,
    borderRadius: 14,
    backgroundColor: '#EEF2F7',
    marginRight: isTinyPhone ? 10 : 12,
  },

  documentInfo: {
    flex: 1,
    minWidth: 0,
  },

  documentTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  documentTitle: {
    flex: 1,
    fontSize: isTinyPhone ? 14 : isSmallPhone ? 15.5 : 16.5,
    color: COLORS.primary,
    fontWeight: '900',
    marginRight: 8,
  },

  typeSmallBadge: {
    borderRadius: 7,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },

  typeSmallBadgeText: {
    color: COLORS.white,
    fontSize: isTinyPhone ? 9 : 10,
    fontWeight: '900',
  },

  documentSubtitle: {
    fontSize: isTinyPhone ? 11.5 : 12.8,
    color: COLORS.muted,
    fontWeight: '600',
    marginTop: 5,
  },

  documentMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },

  documentMeta: {
    fontSize: isTinyPhone ? 11 : 12.5,
    color: COLORS.lightMuted,
    fontWeight: '700',
    marginLeft: 5,
  },

  documentActions: {
    marginTop: isTinyPhone ? 10 : 12,
    paddingTop: isTinyPhone ? 9 : 11,
    borderTopWidth: 1,
    borderTopColor: '#EEF1F6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  actionButton: {
    flex: 1,
    height: isTinyPhone ? 42 : 46,
    borderRadius: 12,
    backgroundColor: '#FAFBFD',
    borderWidth: 1,
    borderColor: '#EEF1F6',
    marginHorizontal: 3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionIconCircle: {
    width: isTinyPhone ? 27 : 30,
    height: isTinyPhone ? 27 : 30,
    borderRadius: isTinyPhone ? 14 : 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 5,
  },

  actionLabel: {
    fontSize: isTinyPhone ? 10.2 : 11.5,
    fontWeight: '900',
  },

  infoBox: {
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#CFE1FF',
    backgroundColor: '#F3F8FF',
    padding: isTinyPhone ? 11 : 13,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: isTinyPhone ? 8 : 12,
  },

  infoIconCircle: {
    width: isTinyPhone ? 36 : 42,
    height: isTinyPhone ? 36 : 42,
    borderRadius: isTinyPhone ? 18 : 21,
    backgroundColor: '#E3EFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  infoText: {
    flex: 1,
    fontSize: isTinyPhone ? 12.3 : 13.5,
    lineHeight: isTinyPhone ? 18 : 20,
    color: COLORS.text,
    fontWeight: '600',
  },

  secureBox: {
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#A4E3BA',
    backgroundColor: '#F4FFF8',
    padding: isTinyPhone ? 12 : 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
  },

  secureIconCircle: {
    width: isTinyPhone ? 42 : 48,
    height: isTinyPhone ? 42 : 48,
    borderRadius: isTinyPhone ? 21 : 24,
    backgroundColor: '#E9F8ED',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  secureTextBox: {
    flex: 1,
    minWidth: 0,
  },

  secureTitle: {
    fontSize: isTinyPhone ? 14 : 16,
    color: COLORS.green,
    fontWeight: '900',
    marginBottom: 4,
  },

  secureSubtitle: {
    fontSize: isTinyPhone ? 11.8 : 13,
    lineHeight: isTinyPhone ? 17 : 19,
    color: COLORS.text,
    fontWeight: '600',
  },

  viewerContent: {
    flex: 1,
    paddingHorizontal: isTinyPhone ? 10 : isSmallPhone ? 12 : 14,
    paddingTop: isTinyPhone ? 10 : 12,
    paddingBottom: 94,
  },

  viewerInfoRow: {
    minHeight: isTinyPhone ? 58 : 64,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: isTinyPhone ? 10 : 12,
    paddingVertical: isTinyPhone ? 8 : 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: isTinyPhone ? 9 : 11,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },

  viewerFileIcon: {
    width: isTinyPhone ? 40 : 44,
    height: isTinyPhone ? 40 : 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  viewerDocInfo: {
    flex: 1,
    minWidth: 0,
  },

  viewerDocTitle: {
    color: COLORS.primary,
    fontSize: isTinyPhone ? 14 : 15.5,
    fontWeight: '900',
  },

  viewerDocMeta: {
    color: COLORS.muted,
    fontSize: isTinyPhone ? 11.2 : 12.5,
    fontWeight: '700',
    marginTop: 4,
  },

  viewerStatusBadge: {
    backgroundColor: COLORS.softGreen,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 9,
    marginLeft: 6,
  },

  viewerStatusText: {
    color: COLORS.green,
    fontSize: isTinyPhone ? 10 : 11.2,
    fontWeight: '900',
  },

  fullImageViewerBox: {
    flex: 1,
    width: '100%',
    minHeight: VIEWER_IMAGE_HEIGHT,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  fullDocumentImage: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.white,
  },

  previewOverlay: {
    position: 'absolute',
    left: 10,
    top: 10,
  },

  previewOverlayBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(6,45,103,0.82)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },

  previewOverlayText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '900',
    marginLeft: 5,
  },

  viewerBottomCard: {
    marginTop: isTinyPhone ? 9 : 11,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#CDEEEB',
    backgroundColor: '#F2FFFE',
    padding: isTinyPhone ? 10 : 12,
  },

  viewerBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  viewerBottomText: {
    flex: 1,
    marginLeft: 7,
    color: COLORS.primary,
    fontSize: isTinyPhone ? 11.8 : 13,
    fontWeight: '900',
  },

  viewerHelpText: {
    marginTop: 6,
    color: COLORS.muted,
    fontSize: isTinyPhone ? 11.3 : 12.5,
    lineHeight: isTinyPhone ? 16 : 18,
    fontWeight: '600',
  },

  savedTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },

  emptyBox: {
    marginTop: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 28,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  emptyIconCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: COLORS.softTeal,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  emptyTitle: {
    fontSize: isTinyPhone ? 18 : 20,
    color: COLORS.primary,
    fontWeight: '900',
    marginBottom: 8,
    textAlign: 'center',
  },

  emptySubtitle: {
    fontSize: isTinyPhone ? 12.5 : 14,
    lineHeight: isTinyPhone ? 18 : 21,
    color: COLORS.muted,
    fontWeight: '600',
    textAlign: 'center',
  },

  goDocumentsButton: {
    marginTop: 18,
    height: 48,
    borderRadius: 15,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  goDocumentsButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '900',
    marginLeft: 8,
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