

import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Platform,
  Dimensions,
  TextInput,
  KeyboardAvoidingView,
  ActivityIndicator,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CustomerBottomNavigation from '../../navigation/CustomerBottomNavigation';
import { useApp } from '../../context/AppContext';
import RazorpayCheckout from 'react-native-razorpay';
import paymentApi from '../../src/api/paymentApi';

const { width } = Dimensions.get('window');

const isTiny = width <= 330;
const isSmall = width <= 380;

const MERCHANT_UPI_ID = 'yourbusiness@upi';
const MERCHANT_NAME = 'Aurov Realty';

const COLORS = {
  navy: '#07337F',
  darkNavy: '#061E54',
  blue: '#0054C8',
  white: '#FFFFFF',
  bg: '#F7FAFF',
  card: '#FFFFFF',
  border: '#DDE8F8',
  borderBlue: '#BFD4F5',
  text: '#0D1B3D',
  muted: '#5D6B86',
  green: '#159620',
  lightGreen: '#EAF8ED',
  softBlue: '#F0F6FF',
  orange: '#F6A21A',
  orangeSoft: '#FFF4DE',
  danger: '#D93025',
  dangerSoft: '#FDECEC',
  purple: '#6941C6',
  purpleSoft: '#F1EAFE',
  shadow: '#0A2E68',
};

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop';

const DEFAULT_LOGO = require('../../assets/images/homelogo.png');

const PAYMENT_METHODS = [
  {
    id: 'upi',
    title: 'UPI Payment',
    subtitle: 'Open any UPI app',
    icon: 'phone-portrait-outline',
  },
  {
    id: 'card',
    title: 'Card Payment',
    subtitle: 'Debit / Credit card',
    icon: 'card-outline',
  },
  {
    id: 'netbanking',
    title: 'Net Banking',
    subtitle: 'Bank transfer / IMPS',
    icon: 'business-outline',
  },
];

function getImageSource(image) {
  if (!image) return { uri: DEFAULT_IMAGE };
  if (typeof image === 'string') return { uri: image };
  return image;
}

function getProjectKind(project = {}) {
  const text = `${project.category || ''} ${project.type || ''} ${
    project.propertyType || ''
  } ${project.plotType || ''} ${project.layoutView || ''} ${
    project.title || ''
  } ${project.name || ''}`.toLowerCase();

  if (text.includes('flat') || text.includes('apartment') || text.includes('tower')) {
    return 'flat';
  }

  if (text.includes('villa')) {
    return 'villa';
  }

  return 'plot';
}

function getUnitMeta(project = {}) {
  const kind = getProjectKind(project);

  if (kind === 'flat') {
    return {
      unitName: 'Flat',
      selectedTitle: 'Selected Flat',
      numberLabel: 'Flat No.',
      category: 'Flat',
      icon: 'business-outline',
    };
  }

  if (kind === 'villa') {
    return {
      unitName: 'Villa',
      selectedTitle: 'Selected Villa',
      numberLabel: 'Villa No.',
      category: 'Villa',
      icon: 'home-outline',
    };
  }

  return {
    unitName: 'Plot',
    selectedTitle: 'Selected Plot',
    numberLabel: 'Plot No.',
    category: 'Farm Plot',
    icon: 'grid-outline',
  };
}

function parseAmount(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : 0;

  const text = String(value || '')
    .replace(/,/g, '')
    .replace(/[^\d.]/g, '');

  const amount = Number(text);
  return Number.isFinite(amount) ? amount : 0;
}

function formatINR(amount) {
  const number = Number(amount || 0);
  if (!number) return 'Not available';
  return `₹${number.toLocaleString('en-IN')}`;
}

function getTenPercentAmount(unit = {}, booking = {}) {
  const savedTenPercent = parseAmount(
    booking?.tenPercentAmount ||
      booking?.tenPercentText ||
      booking?.payableAmount ||
      booking?.advanceAmount
  );

  if (savedTenPercent > 0) return Math.round(savedTenPercent);

  const totalAmount = parseAmount(
    unit.totalPropertyValue ||
      unit.price ||
      unit.unitPrice ||
      booking.totalPropertyValue ||
      booking.totalValue ||
      booking.propertyValue ||
      booking.amount
  );

  if (!totalAmount) return 0;

  return Math.round(totalAmount * 0.1);
}

function getTotalPropertyValue(unit = {}, booking = {}) {
  return (
    unit.totalPropertyValue ||
    unit.price ||
    unit.unitPrice ||
    booking?.totalPropertyValue ||
    booking?.totalValue ||
    booking?.propertyValue ||
    booking?.amount ||
    ''
  );
}

function getProjectImage(project = {}, unit = {}) {
  return (
    unit.images?.[0] ||
    unit.image ||
    project.images?.[0] ||
    project.image ||
    project.layoutImage ||
    DEFAULT_IMAGE
  );
}

function makeProject(app, params = {}) {
  const routeProject = params.venture || params.project || {};
  const routeVentureId = params.ventureId || routeProject.id;
  const booking = params.booking || null;

  const contextProject =
    app.getVentureById?.(routeVentureId || booking?.ventureId) || null;

  const project = {
    ...routeProject,
    ...(contextProject || {}),
  };

  return {
    id: project.id || routeVentureId || booking?.ventureId || '',
    title: project.title || project.name || booking?.ventureName || 'Selected Venture',
    name: project.name || project.title || booking?.ventureName || 'Selected Venture',
    category: project.category || project.type || 'Farm Plot',
    type: project.type || project.category || 'Farm Plots',
    location: project.location || 'Location not added',
    status: project.status || 'Active',
    price: project.price || booking?.totalPropertyValue || 'Price on request',
    image: getProjectImage(project),
    images: Array.isArray(project.images) ? project.images : [],
    layoutImage: project.layoutImage || '',
    units: Array.isArray(project.units) ? project.units : [],
  };
}

function makeUnit(app, project, params = {}) {
  const booking = params.booking || null;
  const routeUnit = params.unit || params.unitDetails || {};
  const unitId = params.unitId || params.selectedUnitId || routeUnit.id || booking?.unitId;

  const contextUnit = unitId ? app.getUnitById?.(unitId) : null;

  const unit = {
    ...routeUnit,
    ...(contextUnit || {}),
  };

  const meta = getUnitMeta(project);

  return {
    id: unit.id || unitId || '',
    ventureId: unit.ventureId || project.id || booking?.ventureId || '',
    no:
      unit.no ||
      unit.unitNumber ||
      params.selectedUnitNo ||
      params.selectedPlotNo ||
      booking?.unitNumber ||
      '-',
    unitNumber:
      unit.unitNumber ||
      unit.no ||
      params.selectedUnitNo ||
      params.selectedPlotNo ||
      booking?.unitNumber ||
      '-',
    area: unit.area || unit.size || booking?.area || '-',
    dimension: unit.dimension || unit.bhk || unit.configuration || booking?.dimension || '-',
    facing: unit.facing || booking?.facing || '-',
    price:
      unit.price ||
      unit.totalPropertyValue ||
      unit.unitPrice ||
      booking?.totalPropertyValue ||
      booking?.totalValue ||
      project.price ||
      'Price on request',
    unitPrice:
      unit.unitPrice ||
      unit.price ||
      unit.totalPropertyValue ||
      booking?.totalPropertyValue ||
      booking?.totalValue ||
      project.price ||
      'Price on request',
    tokenAmount: unit.tokenAmount || booking?.tenPercentText || '',
    totalPropertyValue:
      unit.totalPropertyValue ||
      unit.price ||
      unit.unitPrice ||
      booking?.totalPropertyValue ||
      booking?.totalValue ||
      project.price ||
      '',
    floor: unit.floor || '',
    tower: unit.tower || '',
    bedrooms: unit.bedrooms || '',
    type: unit.type || unit.unitType || meta.unitName,
    unitType: unit.unitType || unit.type || meta.unitName,
    images: Array.isArray(unit.images) ? unit.images : unit.image ? [unit.image] : [],
    status: unit.status || 'Available',
  };
}

function getCustomerFromApp(app, params = {}) {
  const profile = app.profiles?.customer || {};
  const authUser = app.auth?.user || {};

  return {
    id:
      params.customerId ||
      authUser.id ||
      profile.id ||
      profile.phone ||
      params.mobile ||
      params.phone ||
      'CUSTOMER-LOCAL',
    name:
      params.fullName ||
      params.customerName ||
      params.name ||
      profile.name ||
      authUser.name ||
      '',
    mobile:
      params.mobile ||
      params.phone ||
      profile.phone ||
      authUser.phone ||
      '',
    email:
      params.email ||
      profile.email ||
      authUser.email ||
      '',
    address:
      params.address ||
      profile.address ||
      '',
  };
}

function getBookingFromRouteOrContext(app, params = {}) {
  const bookingId = params.bookingId || params.booking?.id;

  if (!bookingId) return params.booking || null;

  return app.bookings?.find(item => item.id === bookingId) || params.booking || null;
}

function canPayBooking(booking) {
  if (!booking) return false;

  return (
    booking.status === 'ADMIN_APPROVED' ||
    booking.status === 'OPERATIONS_APPROVED' ||
    booking.status === 'Approved' ||
    booking.paymentStatus === 'WAITING_10_PERCENT' ||
    booking.paymentStatus === 'Payment Due' ||
    booking.paymentStatus === 'Pending' ||
    booking.stage === 'Approved'
  );
}

function buildUpiUrl({ amount, bookingId, customerName }) {
  const note = `Booking ${bookingId} manual booking payment ${customerName || ''}`;
  const query = new URLSearchParams({
    pa: MERCHANT_UPI_ID,
    pn: MERCHANT_NAME,
    am: String(Number(amount || 0)),
    cu: 'INR',
    tn: note,
  });

  return `upi://pay?${query.toString()}`;
}

function Header({ navigation }) {
  return (
    <View style={styles.header}>
      <TouchableOpacity
        activeOpacity={0.75}
        style={styles.backBtn}
        onPress={() => navigation?.goBack?.()}
      >
        <Ionicons name="arrow-back" size={22} color={COLORS.navy} />
      </TouchableOpacity>

      <Image source={DEFAULT_LOGO} style={styles.logo} resizeMode="contain" />

      <TouchableOpacity
        activeOpacity={0.75}
        style={styles.profileCircle}
        onPress={() => navigation?.navigate?.('CustomerProfile')}
      >
        <Ionicons name="person" size={18} color={COLORS.white} />
      </TouchableOpacity>
    </View>
  );
}

function FlowStatusCard({ mode, booking }) {
  let title = 'Reservation Request';
  let text = 'Submit your request first. Operations Head will verify and approve it.';
  let icon = 'document-text-outline';
  let bg = COLORS.softBlue;
  let color = COLORS.blue;

  if (mode === 'payment') {
    title = 'Booking Payment Required';
    text = 'Operations approved your reservation. Enter the manual booking amount and wait for Operations / Finance verification.';
    icon = 'card-outline';
    bg = COLORS.lightGreen;
    color = COLORS.green;
  }

  if (mode === 'waiting') {
    title = 'Waiting for Operations Approval';
    text = 'Your reservation request is already sent. Payment will be enabled after Operations approval.';
    icon = 'time-outline';
    bg = COLORS.orangeSoft;
    color = COLORS.orange;
  }

  if (mode === 'submitted') {
    title = 'Payment Submitted';
    text = 'Your payment is submitted. Operations Head will verify and confirm the booking.';
    icon = 'hourglass-outline';
    bg = COLORS.orangeSoft;
    color = COLORS.orange;
  }

  if (mode === 'confirmed') {
    title = 'Booking Confirmed';
    text = 'Your payment is verified and booking is confirmed.';
    icon = 'checkmark-circle-outline';
    bg = COLORS.lightGreen;
    color = COLORS.green;
  }

  if (mode === 'rejected') {
    title = 'Reservation Rejected';
    text = booking?.rejectionReason || 'Operations Head rejected this reservation request.';
    icon = 'close-circle-outline';
    bg = COLORS.dangerSoft;
    color = COLORS.danger;
  }

  return (
    <View style={[styles.flowCard, { backgroundColor: bg }]}>
      <View style={styles.flowIconBox}>
        <Ionicons name={icon} size={24} color={color} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={[styles.flowTitle, { color }]}>{title}</Text>
        <Text style={styles.flowText}>{text}</Text>
      </View>
    </View>
  );
}

function SelectedUnitCard({ project, unit, meta }) {
  return (
    <View style={styles.selectedCard}>
      <Text style={styles.cardTitle}>Selected Unit</Text>

      <View style={styles.unitMainRow}>
        <Image
          source={getImageSource(getProjectImage(project, unit))}
          style={styles.unitImage}
        />

        <View style={styles.unitInfo}>
          <Text style={styles.projectName} numberOfLines={2}>
            {project.title}
          </Text>

          <View style={styles.badgeRow}>
            <View style={styles.greenBadge}>
              <Text style={styles.greenBadgeText}>{meta.category}</Text>
            </View>

            <Text style={styles.plotNoText}>
              {meta.numberLabel} {unit.unitNumber || unit.no}
            </Text>
          </View>

          <View style={styles.specRow}>
            <View style={styles.specItem}>
              <Ionicons name="scan-outline" size={17} color={COLORS.navy} />
              <Text style={styles.specText}>{unit.area}</Text>
            </View>

            <View style={styles.verticalLine} />

            <View style={styles.specItem}>
              <Ionicons name="navigate-circle-outline" size={18} color={COLORS.navy} />
              <Text style={styles.specText}>{unit.facing} Facing</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

function InputBox({
  icon,
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  maxLength,
  error,
  multiline,
  editable = true,
}) {
  return (
    <View style={styles.inputWrapper}>
      <View style={[styles.inputBox, multiline && styles.textAreaBox, error && styles.inputError]}>
        <View style={styles.inputIconBox}>
          <Ionicons name={icon} size={20} color={error ? COLORS.danger : COLORS.blue} />
        </View>

        <View style={styles.inputContent}>
          <Text style={styles.inputLabel}>{label}</Text>

          <TextInput
            value={value}
            editable={editable}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor="#8A96A8"
            keyboardType={keyboardType || 'default'}
            maxLength={maxLength}
            multiline={multiline}
            style={[styles.textInput, multiline && styles.textArea, !editable && styles.disabledInput]}
          />
        </View>
      </View>

      {error ? (
        <View style={styles.errorRow}>
          <Ionicons name="alert-circle-outline" size={13} color={COLORS.danger} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}

function CustomerDetailsForm({
  fullName,
  mobile,
  email,
  address,
  setFullName,
  setMobile,
  setEmail,
  setAddress,
  errors,
  clearError,
  disabled,
}) {
  return (
    <View style={styles.detailsCard}>
      <Text style={styles.cardTitle}>Customer Details</Text>

      <InputBox
        icon="person-outline"
        label="Customer Name"
        value={fullName}
        editable={!disabled}
        onChangeText={value => {
          setFullName(value);
          clearError('name');
        }}
        placeholder="Enter full name"
        error={errors.name}
      />

      <InputBox
        icon="call-outline"
        label="Mobile Number"
        value={mobile}
        editable={!disabled}
        onChangeText={value => {
          setMobile(value.replace(/[^0-9]/g, ''));
          clearError('mobile');
        }}
        placeholder="Enter 10-digit mobile number"
        keyboardType="phone-pad"
        maxLength={10}
        error={errors.mobile}
      />

      <InputBox
        icon="mail-outline"
        label="Email Address"
        value={email}
        editable={!disabled}
        onChangeText={value => {
          setEmail(value);
          clearError('email');
        }}
        placeholder="Enter email address"
        keyboardType="email-address"
        error={errors.email}
      />

      <InputBox
        icon="location-outline"
        label="Address"
        value={address}
        editable={!disabled}
        onChangeText={value => {
          setAddress(value);
          clearError('address');
        }}
        placeholder="Enter address"
        multiline
        error={errors.address}
      />
    </View>
  );
}

function PriceRow({ label, value, strong }) {
  return (
    <View style={styles.priceRow}>
      <Text style={[styles.priceLabel, strong && styles.priceLabelStrong]} numberOfLines={1}>
        {label}
      </Text>

      <View style={styles.dots} />

      <Text style={[styles.priceValue, strong && styles.priceValueStrong]} numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}

function PriceSummaryCard({ unit, booking, manualAmountText, mode }) {
  const totalValue = getTotalPropertyValue(unit, booking);
  const totalNumber = parseAmount(totalValue);
  const totalText = totalNumber ? formatINR(totalNumber) : 'Price not available';
  const amountNumber = parseAmount(manualAmountText || booking?.bookingAmount || booking?.amount);
  const payableText = amountNumber ? formatINR(amountNumber) : 'Customer will enter amount';

  return (
    <View style={styles.priceCard}>
      <View style={styles.priceTitleRow}>
        <Text style={styles.cardTitle}>Booking Payment Summary</Text>
        <View style={styles.tenBadge}>
          <Text style={styles.tenBadgeText}>Manual</Text>
        </View>
      </View>

      <PriceRow label="Total Property Value" value={totalText} />
      <PriceRow label="Payment Rule" value="Customer enters booking amount manually" />

      <View style={styles.solidDivider} />

      <PriceRow label="Customer Entered Amount" value={payableText} strong />

      <View style={styles.blueDottedLine} />

      <View style={styles.totalRow}>
        <Text style={styles.totalText} numberOfLines={1}>
          {mode === 'payment' ? 'Payable Now' : 'Booking Amount'}
        </Text>

        <Text style={styles.totalAmount} numberOfLines={1}>
          {payableText}
        </Text>
      </View>
    </View>
  );
}

function ManualBookingPaymentForm({
  bookingAmount,
  setBookingAmount,
  paymentReference,
  setPaymentReference,
  remarks,
  setRemarks,
  errors,
  clearError,
  disabled,
}) {
  if (disabled) return null;

  return (
    <View style={styles.detailsCard}>
      <Text style={styles.cardTitle}>Manual Booking Payment</Text>
      <Text style={styles.helperText}>
        Enter the booking/payment amount manually. The app will not auto-calculate any percentage.
      </Text>

      <InputBox
        icon="cash-outline"
        label="Booking / Payment Amount *"
        value={bookingAmount}
        editable={!disabled}
        onChangeText={value => {
          setBookingAmount(value.replace(/[^0-9.]/g, ''));
          clearError('bookingAmount');
        }}
        placeholder="Enter amount paid / payable"
        keyboardType="numeric"
        error={errors.bookingAmount}
      />

      <InputBox
        icon="receipt-outline"
        label="Transaction / Reference Number"
        value={paymentReference}
        editable={!disabled}
        onChangeText={value => {
          setPaymentReference(value);
          clearError('payment');
        }}
        placeholder="Enter UTR / cash receipt / cheque reference"
        error=""
      />

      <InputBox
        icon="chatbox-ellipses-outline"
        label="Remarks"
        value={remarks}
        editable={!disabled}
        onChangeText={value => setRemarks(value)}
        placeholder="Enter remarks for Operations Head"
        multiline
        error=""
      />
    </View>
  );
}

function ChecklistCard({ mode }) {
  const items =
    mode === 'payment'
      ? [
          'Enter the exact manual amount paid/payable',
          'UPI payment can open your payment app',
          'Payment goes for Operations / Finance verification',
          'Booking confirms after verification',
        ]
      : [
          'Your selected unit request goes to Operations Head',
          'Operations Head verifies unit availability',
          'Manual amount is saved with the request',
          'Payment details go to Operations and Finance',
        ];

  return (
    <View style={styles.checkCard}>
      <Text style={styles.cardTitle}>Reservation Checklist</Text>

      <View style={styles.checkGrid}>
        {items.map(item => (
          <View key={item} style={styles.checkItem}>
            <View style={styles.checkIcon}>
              <Ionicons name="checkmark" size={14} color={COLORS.green} />
            </View>
            <Text style={styles.checkText}>{item}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function PaymentMethodCard({ selected, onSelect, visible }) {
  if (!visible) return null;

  return (
    <View style={styles.paymentCard}>
      <Text style={styles.cardTitle}>Choose Payment Method</Text>

      <View style={styles.paymentRow}>
        {PAYMENT_METHODS.map((method, index) => {
          const active = selected === method.id;

          return (
            <TouchableOpacity
              key={method.id}
              activeOpacity={0.86}
              style={[
                styles.paymentOption,
                active && styles.paymentOptionActive,
                index !== PAYMENT_METHODS.length - 1 && !isSmall && styles.paymentOptionGap,
              ]}
              onPress={() => onSelect(method.id)}
            >
              <View style={styles.paymentTopRow}>
                <View style={[styles.paymentIconBox, active && styles.paymentIconBoxActive]}>
                  <Ionicons
                    name={method.icon}
                    size={23}
                    color={active ? COLORS.white : COLORS.navy}
                  />
                </View>

                <View style={[styles.radioOuter, active && styles.radioOuterActive]}>
                  {active ? <View style={styles.radioInner} /> : null}
                </View>
              </View>

              <Text style={styles.paymentTitle} numberOfLines={1}>
                {method.title}
              </Text>

              <Text style={styles.paymentSubtitle} numberOfLines={2}>
                {method.subtitle}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

function PaymentDetailsCard({
  visible,
  method,
  amountText,
  paymentReference,
  setPaymentReference,
  clearError,
}) {
  if (!visible) return null;

  const isUpi = method === 'upi';
  const isCard = method === 'card';

  return (
    <View style={styles.realPaymentCard}>
      <View style={styles.realPaymentTop}>
        <View style={styles.realPaymentIcon}>
          <Ionicons
            name={isUpi ? 'qr-code-outline' : isCard ? 'card-outline' : 'business-outline'}
            size={24}
            color={COLORS.blue}
          />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.realPaymentTitle}>
            {isUpi ? 'Real UPI Payment' : isCard ? 'Card Payment Reference' : 'Bank Transfer Reference'}
          </Text>
          <Text style={styles.realPaymentSub}>
            {isUpi
              ? `Pay ${amountText} using your UPI app.`
              : `After paying ${amountText}, enter payment reference.`}
          </Text>
        </View>
      </View>

      {isUpi ? (
        <View style={styles.upiBox}>
          <InfoMini label="Merchant UPI" value={MERCHANT_UPI_ID} />
          <InfoMini label="Merchant Name" value={MERCHANT_NAME} />
          <InfoMini label="Amount" value={amountText} />
        </View>
      ) : null}

      <InputBox
        icon="receipt-outline"
        label={isUpi ? 'Transaction ID / UTR optional' : 'Transaction ID / Reference'}
        value={paymentReference}
        onChangeText={value => {
          setPaymentReference(value);
          clearError('payment');
        }}
        placeholder={isUpi ? 'Enter UPI ref after payment' : 'Enter payment reference'}
        error=""
      />

      <View style={styles.realPaymentNote}>
        <Ionicons name="information-circle-outline" size={17} color={COLORS.blue} />
        <Text style={styles.realPaymentNoteText}>
          {isUpi
            ? 'The Pay button opens your UPI app. Operations / Finance will verify the payment before confirming booking.'
            : 'For live card/net banking collection, connect Razorpay/Stripe in production. This screen stores your reference for Operations / Finance verification.'}
        </Text>
      </View>
    </View>
  );
}

function InfoMini({ label, value }) {
  return (
    <View style={styles.infoMiniRow}>
      <Text style={styles.infoMiniLabel}>{label}</Text>
      <Text style={styles.infoMiniValue} numberOfLines={1}>{value}</Text>
    </View>
  );
}

function TermsBox({ agreed, setAgreed, error, mode }) {
  return (
    <View style={styles.termsWrapper}>
      <TouchableOpacity
        activeOpacity={0.8}
        style={[styles.checkBox, agreed && styles.checkBoxActive, error && styles.checkBoxError]}
        onPress={() => setAgreed(!agreed)}
      >
        {agreed ? <Ionicons name="checkmark" size={18} color={COLORS.white} /> : null}
      </TouchableOpacity>

      <Text style={styles.termsText}>
        I agree to the{' '}
        <Text style={styles.linkText}>
          {mode === 'payment' ? 'manual payment terms' : 'reservation request terms'}
        </Text>{' '}
        and <Text style={styles.linkText}>cancellation policy</Text>.
      </Text>
    </View>
  );
}

function SecurityNote({ mode }) {
  return (
    <View style={styles.securityNote}>
      <View style={styles.securityIconBox}>
        <Ionicons name="shield-checkmark-outline" size={24} color={COLORS.green} />
      </View>

      <Text style={styles.securityText}>
        {mode === 'payment'
          ? 'Your manual payment details will be submitted for Operations / Finance verification. Booking confirms only after verification.'
          : 'The customer-entered booking amount is saved with the request and sent to Operations Head.'}{' '}
        <Text style={styles.securityGreen}>This keeps the booking flow correct.</Text>
      </Text>
    </View>
  );
}

export default function ReservePaymentSummaryScreen({ navigation, route }) {
  const app = useApp();
  const params = route?.params || {};

  const booking = useMemo(
    () => getBookingFromRouteOrContext(app, params),
    [app.bookings, params?.bookingId, params?.booking]
  );

  const project = useMemo(() => makeProject(app, { ...params, booking }), [
    app.ventures,
    params,
    booking,
  ]);

  const unit = useMemo(() => makeUnit(app, project, { ...params, booking }), [
    app.ventures,
    project,
    params,
    booking,
  ]);

  const meta = useMemo(() => getUnitMeta(project), [project]);
  const initialCustomer = useMemo(() => getCustomerFromApp(app, params), [app.auth, app.profiles, params]);

  const paymentAlreadySubmitted =
    booking?.paymentStatus === 'PENDING_VERIFICATION' ||
    booking?.paymentStatus === 'Pending' ||
    booking?.status === 'PAYMENT_UPLOADED';

  const paymentVerified =
    booking?.paymentStatus === '10_PERCENT_VERIFIED' ||
    booking?.paymentStatus === 'Verified' ||
    booking?.status === 'CONFIRMED' ||
    booking?.status === 'Confirmed';

  const rejected =
    booking?.status === 'REJECTED' ||
    booking?.approvalStatus === 'REJECTED';

  const waitingForApproval =
    booking &&
    !canPayBooking(booking) &&
    !paymentAlreadySubmitted &&
    !paymentVerified &&
    !rejected;

  const screenMode = paymentVerified
    ? 'confirmed'
    : rejected
      ? 'rejected'
      : paymentAlreadySubmitted
        ? 'submitted'
        : canPayBooking(booking)
          ? 'payment'
          : waitingForApproval
            ? 'waiting'
            : 'request';

  const savedManualAmount = booking?.bookingAmount || booking?.manualAmount || booking?.amount || '';
  const [bookingAmount, setBookingAmount] = useState(String(savedManualAmount || ''));
  const manualBookingAmount = parseAmount(bookingAmount);
  const payableAmountText = manualBookingAmount ? formatINR(manualBookingAmount) : 'Enter amount';

  const [fullName, setFullName] = useState(initialCustomer.name);
  const [mobile, setMobile] = useState(initialCustomer.mobile);
  const [email, setEmail] = useState(initialCustomer.email);
  const [address, setAddress] = useState(initialCustomer.address);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [paymentReference, setPaymentReference] = useState(booking?.referenceNumber || booking?.transactionId || '');
  const [remarks, setRemarks] = useState(booking?.remarks || booking?.notes || '');
  const [agreed, setAgreed] = useState(false);
  const [processing, setProcessing] = useState(false);

  const [errors, setErrors] = useState({
    name: '',
    mobile: '',
    email: '',
    address: '',
    terms: '',
    payment: '',
    bookingAmount: '',
  });

  const clearError = key => {
    setErrors(prev => ({ ...prev, [key]: '' }));
  };

  const validate = () => {
    const nextErrors = {
      name: '',
      mobile: '',
      email: '',
      address: '',
      terms: '',
      payment: '',
      bookingAmount: '',
    };

    let valid = true;

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.name = 'Please enter customer name';
      valid = false;
    }

    if (!/^[6-9]\d{9}$/.test(mobile.trim())) {
      nextErrors.mobile = 'Enter valid 10-digit mobile number';
      valid = false;
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter valid email address';
      valid = false;
    }

    if (!address.trim() || address.trim().length < 4) {
      nextErrors.address = 'Please enter customer address';
      valid = false;
    }

    if ((screenMode === 'request' || screenMode === 'payment') && !manualBookingAmount) {
      nextErrors.bookingAmount = 'Please enter booking/payment amount manually';
      valid = false;
    }

    if (!agreed) {
      nextErrors.terms = 'Please accept terms';
      valid = false;
    }

    setErrors(nextErrors);
    return valid;
  };

  const buildCustomer = () => ({
    id: initialCustomer.id || mobile.trim() || 'CUSTOMER-LOCAL',
    name: fullName.trim(),
    phone: mobile.trim(),
    mobile: mobile.trim(),
    email: email.trim(),
    address: address.trim(),
  });

  const handleSubmitRequest = () => {
    if (processing) return;
    if (!validate()) return;

    if (!project.id || !unit.id) {
      setErrors(prev => ({
        ...prev,
        terms: 'Venture or unit details missing. Please select unit again.',
      }));
      return;
    }

    setProcessing(true);

    const customer = buildCustomer();
    const requestId = `REQ-${Date.now().toString().slice(-6)}`;

    app.requestReservation?.({
      id: requestId,
      ventureId: project.id,
      unitId: unit.id,
      customer,
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      customerEmail: customer.email,
      customerAddress: customer.address,
      ventureName: project.title,
      unitNumber: unit.unitNumber,
      totalPropertyValue: getTotalPropertyValue(unit, booking),
      bookingAmount: bookingAmount.trim(),
      manualAmount: bookingAmount.trim(),
      amount: bookingAmount.trim(),
      tenPercentAmount: manualBookingAmount,
      paymentMode: paymentMethod,
      paymentMethod,
      mode: paymentMethod,
      transactionId: paymentReference.trim(),
      referenceNumber: paymentReference.trim(),
      remarks: remarks.trim(),
      notes: remarks.trim() || 'Customer requested reservation from mobile app.',
      status: 'PENDING_OPERATIONS_REVIEW',
      bookingStatus: 'PENDING_OPERATIONS_REVIEW',
      paymentStatus: 'Pending',
      dateTime: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    });

    app.addPayment?.({
      id: `PAY-${Date.now().toString().slice(-8)}`,
      bookingId: requestId,
      customerId: customer.id,
      customerName: customer.name,
      amount: manualBookingAmount,
      paymentMode: paymentMethod,
      paymentMethod,
      mode: paymentMethod,
      transactionId: paymentReference.trim(),
      referenceNumber: paymentReference.trim(),
      paymentDate: new Date().toISOString(),
      status: 'Pending',
      paymentStatus: 'Pending',
      remarks: remarks.trim(),
      createdAt: new Date().toISOString(),
    });

    setTimeout(() => {
      setProcessing(false);
      navigation?.navigate?.('PaymentSuccess', {
        resultType: 'reservation_request',
        venture: project,
        unit,
        customer,
        amount: payableAmountText,
        bookingId: requestId,
        statusTitle: 'Reservation Request Sent',
        statusSubtitle:
          'Operations Head will review this booking and verify the manually entered payment details.',
      });
    }, 500);
  };

  const handleSubmitPayment = async () => {
    if (processing) return;
    if (!validate()) return;

    if (!booking?.id) {
      setErrors(prev => ({
        ...prev,
        terms: 'Booking not found. Please open this from My Bookings after Operations approval.',
      }));
      return;
    }

    setProcessing(true);

    const customer = buildCustomer();
    const transactionId =
      paymentReference.trim() ||
      `${paymentMethod.toUpperCase()}${Date.now().toString().slice(-8)}`;

    try {
      const order = await paymentApi.createOrder({
        bookingId: Number(booking.id),
        customerId: Number(customer.id || booking.customerId),
        amount: manualBookingAmount,
        customerName: customer.name,
        customerEmail: customer.email,
        customerPhone: customer.phone,
      });

      const razorpayResult = await RazorpayCheckout.open({
        key: order.key,
        amount: order.amount,
        currency: order.currency || 'INR',
        name: 'Aurov Real Estate',
        description: 'Booking Payment',
        order_id: order.orderId,
        prefill: {
          name: customer.name,
          email: customer.email,
          contact: customer.phone,
        },
        theme: { color: '#082B5F' },
      });

      const verifiedPayment = await paymentApi.verifyPayment({
        razorpay_order_id: razorpayResult.razorpay_order_id || order.orderId,
        razorpay_payment_id: razorpayResult.razorpay_payment_id,
        razorpay_signature: razorpayResult.razorpay_signature,
      });

      await app.addPayment?.({
        id: verifiedPayment?.id || `PAY-${Date.now().toString().slice(-8)}`,
        bookingId: booking.id,
        amount: manualBookingAmount,
        customerId: customer.id,
        customerName: customer.name,
        mode: paymentMethod,
        paymentMethod,
        gateway: 'Razorpay',
        transactionId: razorpayResult.razorpay_payment_id || transactionId,
        referenceNumber: razorpayResult.razorpay_payment_id || transactionId,
        razorpayOrderId: razorpayResult.razorpay_order_id || order.orderId,
        razorpaySignature: razorpayResult.razorpay_signature,
        customer,
        status: 'Verified',
        paymentStatus: 'Verified',
        paymentDate: new Date().toISOString(),
        remarks: remarks.trim(),
        createdAt: new Date().toISOString(),
      });

      setProcessing(false);
      navigation?.navigate?.('PaymentSuccess', {
        resultType: 'payment_success',
        venture: project,
        unit,
        customer,
        paymentMethod,
        transactionId: razorpayResult.razorpay_payment_id || transactionId,
        amount: payableAmountText,
        bookingId: booking.id,
        paidAt: new Date().toISOString(),
        statusTitle: 'Payment Successful',
        statusSubtitle: 'Payment verified by backend. Booking status updated for Operations / Finance.',
      });
    } catch (razorpayError) {
      setProcessing(false);
      setErrors(prev => ({
        ...prev,
        payment:
          razorpayError?.friendlyMessage ||
          razorpayError?.description ||
          razorpayError?.message ||
          'Payment failed or cancelled. Booking is not marked as paid.',
      }));
    }
  };

  const handlePrimaryAction = () => {
    if (screenMode === 'payment') {
      handleSubmitPayment();
      return;
    }

    if (screenMode === 'request') {
      handleSubmitRequest();
    }
  };

  const buttonDisabled =
    processing ||
    screenMode === 'waiting' ||
    screenMode === 'submitted' ||
    screenMode === 'confirmed' ||
    screenMode === 'rejected';

  const buttonText =
    screenMode === 'payment'
      ? `Submit Payment ${payableAmountText}`
      : screenMode === 'request'
        ? 'Send Reservation Request'
        : screenMode === 'waiting'
          ? 'Waiting for Operations Approval'
          : screenMode === 'submitted'
            ? 'Payment Under Verification'
            : screenMode === 'confirmed'
              ? 'Booking Confirmed'
              : 'Reservation Rejected';

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <Header navigation={navigation} />

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollContent}
          >
            <View style={styles.titleBlock}>
              <Text
                style={styles.pageTitle}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.75}
              >
                {screenMode === 'payment' ? 'Manual Payment Summary' : 'Reservation Summary'}
              </Text>
              <Text style={styles.pageSubtitle}>
                {screenMode === 'payment'
                  ? 'Operations approved this unit. Enter the payment amount manually.'
                  : 'Send reservation request with manual payment amount to Operations Head.'}
              </Text>
            </View>

            <FlowStatusCard mode={screenMode} booking={booking} />

            <SelectedUnitCard project={project} unit={unit} meta={meta} />

            <CustomerDetailsForm
              fullName={fullName}
              mobile={mobile}
              email={email}
              address={address}
              setFullName={setFullName}
              setMobile={setMobile}
              setEmail={setEmail}
              setAddress={setAddress}
              errors={errors}
              clearError={clearError}
              disabled={screenMode !== 'request' && screenMode !== 'payment'}
            />

            <ManualBookingPaymentForm
              bookingAmount={bookingAmount}
              setBookingAmount={setBookingAmount}
              paymentReference={paymentReference}
              setPaymentReference={setPaymentReference}
              remarks={remarks}
              setRemarks={setRemarks}
              errors={errors}
              clearError={clearError}
              disabled={screenMode !== 'request' && screenMode !== 'payment'}
            />

            <PriceSummaryCard
              unit={unit}
              booking={booking}
              manualAmountText={bookingAmount}
              mode={screenMode}
            />

            <ChecklistCard mode={screenMode} />

            <PaymentMethodCard
              selected={paymentMethod}
              onSelect={value => {
                setPaymentMethod(value);
                clearError('payment');
              }}
              visible={screenMode === 'request' || screenMode === 'payment'}
            />

            <PaymentDetailsCard
              visible={screenMode === 'request' || screenMode === 'payment'}
              method={paymentMethod}
              amountText={payableAmountText}
              paymentReference={paymentReference}
              setPaymentReference={setPaymentReference}
              clearError={clearError}
            />

            {errors.payment ? (
              <View style={styles.errorRow}>
                <Ionicons name="alert-circle-outline" size={13} color={COLORS.danger} />
                <Text style={styles.errorText}>{errors.payment}</Text>
              </View>
            ) : null}

            {(screenMode === 'request' || screenMode === 'payment') ? (
              <>
                <TermsBox
                  agreed={agreed}
                  setAgreed={value => {
                    setAgreed(value);
                    clearError('terms');
                  }}
                  error={errors.terms}
                  mode={screenMode}
                />

                {errors.terms ? (
                  <View style={styles.errorRow}>
                    <Ionicons name="alert-circle-outline" size={13} color={COLORS.danger} />
                    <Text style={styles.errorText}>{errors.terms}</Text>
                  </View>
                ) : null}
              </>
            ) : null}

            <TouchableOpacity
              activeOpacity={0.9}
              disabled={buttonDisabled}
              style={[styles.payButton, buttonDisabled && styles.payButtonDisabled]}
              onPress={handlePrimaryAction}
            >
              {processing ? (
                <ActivityIndicator size="small" color={COLORS.white} />
              ) : (
                <>
                  <Text style={styles.payButtonText}>{buttonText}</Text>
                  <Ionicons name="arrow-forward" size={23} color={COLORS.white} />
                </>
              )}
            </TouchableOpacity>

            <SecurityNote mode={screenMode} />
          </ScrollView>

          <CustomerBottomNavigation navigation={navigation} activeTab="Bookings" />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

export function PaymentSuccessScreen({ navigation, route }) {
  const params = route?.params || {};
  const project = params.venture || {};
  const unit = params.unit || {};
  const customer = params.customer || {};
  const amount = params.amount || 'No payment collected';
  const bookingId = params.bookingId || 'AUROV-REQUEST';
  const resultType = params.resultType || 'payment_submitted';
  const transactionId = params.transactionId || '';

  const isRequest = resultType === 'reservation_request';

  const title =
    params.statusTitle ||
    (isRequest ? 'Reservation Request Sent' : 'Payment Submitted');

  const subtitle =
    params.statusSubtitle ||
    (isRequest
      ? 'Operations Head will approve the request. Payment opens only after approval.'
      : 'Your payment is submitted for Operations / Finance verification.');

  const goHome = () => {
    navigation?.reset?.({
      index: 0,
      routes: [{ name: 'CustomerHome' }],
    });
  };

  return (
    <View style={styles.successRoot}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <SafeAreaView style={styles.successSafe}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.successContent}
        >
          <Image source={DEFAULT_LOGO} style={styles.successLogo} resizeMode="contain" />

          <View style={[styles.successCircle, isRequest && styles.requestCircle]}>
            <Ionicons
              name={isRequest ? 'time-outline' : 'checkmark'}
              size={58}
              color={COLORS.white}
            />
          </View>

          <Text style={styles.successTitle}>{title}</Text>

          <Text style={styles.successSubtitle}>{subtitle}</Text>

          <View style={styles.successAmountCard}>
            <Text style={styles.successAmountLabel}>
              {isRequest ? 'Payment Status' : 'Amount Submitted'}
            </Text>

            <Text style={[styles.successAmount, isRequest && { color: COLORS.orange }]}>
              {amount}
            </Text>

            <View style={styles.successDivider} />

            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>
                {isRequest ? 'Request ID' : 'Booking ID'}
              </Text>
              <Text style={styles.receiptValue}>{bookingId}</Text>
            </View>

            {transactionId ? (
              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>Transaction ID</Text>
                <Text style={styles.receiptValue}>{transactionId}</Text>
              </View>
            ) : null}

            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>Project</Text>
              <Text style={styles.receiptValue} numberOfLines={1}>
                {project.title || project.name || 'Selected Venture'}
              </Text>
            </View>

            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>Unit</Text>
              <Text style={styles.receiptValue}>
                {unit.unitNumber || unit.no || '-'}
              </Text>
            </View>

            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>Customer</Text>
              <Text style={styles.receiptValue} numberOfLines={1}>
                {customer.name || 'Customer'}
              </Text>
            </View>

            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>Mobile</Text>
              <Text style={styles.receiptValue}>
                {customer.mobile || customer.phone || 'Not Available'}
              </Text>
            </View>

            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>Status</Text>
              <View style={[styles.successBadge, isRequest && styles.requestBadge]}>
                <Text style={[styles.successBadgeText, isRequest && styles.requestBadgeText]}>
                  {isRequest ? 'OPERATIONS REVIEW' : 'VERIFICATION PENDING'}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.successNote}>
            <Ionicons name="information-circle-outline" size={20} color={COLORS.blue} />
            <Text style={styles.successNoteText}>
              {isRequest
                ? 'Operations Head will check the reservation request. Once approved, open My Bookings and submit the manual booking amount.'
                : 'Operations Head will verify your payment. After verification, this unit will be marked as booked.'}
            </Text>
          </View>

          <TouchableOpacity activeOpacity={0.9} style={styles.homeButton} onPress={goHome}>
            <Ionicons name="home-outline" size={22} color={COLORS.white} />
            <Text style={styles.homeButtonText}>Back to Home</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.bookingButton}
            onPress={() => navigation?.navigate?.('MyBookings')}
          >
            <Ionicons name="calendar-outline" size={21} color={COLORS.navy} />
            <Text style={styles.bookingButtonText}>View My Bookings</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  safe: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    height: isSmall ? 54 : 60,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: isTiny ? 130 : 156,
    height: 42,
  },
  profileCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#E7EEF9',
  },
  scrollContent: {
    paddingHorizontal: isTiny ? 12 : 16,
    paddingBottom: Platform.OS === 'ios' ? 104 : 92,
  },
  titleBlock: {
    marginTop: 2,
    marginBottom: 12,
  },
  pageTitle: {
    color: COLORS.darkNavy,
    fontSize: isTiny ? 21 : isSmall ? 23 : 25,
    fontWeight: '900',
    lineHeight: 30,
  },
  pageSubtitle: {
    marginTop: 2,
    color: COLORS.muted,
    fontSize: isTiny ? 11.5 : 13,
    fontWeight: '700',
  },
  flowCard: {
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  flowIconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
    backgroundColor: COLORS.white,
  },
  flowTitle: {
    fontSize: 14,
    fontWeight: '900',
  },
  flowText: {
    marginTop: 3,
    color: COLORS.text,
    fontSize: 11.5,
    lineHeight: 16,
    fontWeight: '700',
  },
  selectedCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.borderBlue,
    backgroundColor: COLORS.white,
    padding: 12,
    marginBottom: 12,
  },
  cardTitle: {
    color: COLORS.darkNavy,
    fontSize: isTiny ? 15 : 17,
    fontWeight: '900',
    marginBottom: 10,
  },
  helperText: {
    color: COLORS.muted,
    fontSize: 12.2,
    fontWeight: '700',
    lineHeight: 18,
    marginTop: -4,
    marginBottom: 10,
  },
  unitMainRow: {
    flexDirection: isSmall ? 'column' : 'row',
  },
  unitImage: {
    width: isSmall ? '100%' : 136,
    height: isSmall ? 118 : 94,
    borderRadius: 10,
    backgroundColor: '#E8EEF7',
  },
  unitInfo: {
    flex: 1,
    marginLeft: isSmall ? 0 : 12,
    marginTop: isSmall ? 10 : 0,
    justifyContent: 'center',
  },
  projectName: {
    color: COLORS.navy,
    fontSize: isTiny ? 16 : 18,
    fontWeight: '900',
  },
  badgeRow: {
    marginTop: 9,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  greenBadge: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: '#F2FFF4',
    borderWidth: 1,
    borderColor: '#BDEBC7',
    marginRight: 10,
    marginBottom: 4,
  },
  greenBadgeText: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '900',
  },
  plotNoText: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 4,
  },
  specRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  specItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  specText: {
    marginLeft: 6,
    color: COLORS.text,
    fontSize: 12.5,
    fontWeight: '700',
  },
  verticalLine: {
    width: 1,
    height: 22,
    backgroundColor: COLORS.border,
    marginHorizontal: 13,
  },
  detailsCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.borderBlue,
    backgroundColor: COLORS.white,
    padding: 12,
    marginBottom: 12,
  },
  inputWrapper: {
    marginBottom: 10,
  },
  inputBox: {
    minHeight: 58,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  textAreaBox: {
    minHeight: 82,
    alignItems: 'flex-start',
    paddingTop: 11,
  },
  inputError: {
    borderColor: COLORS.danger,
  },
  inputIconBox: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: COLORS.softBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
  },
  inputContent: {
    flex: 1,
  },
  inputLabel: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 3,
  },
  textInput: {
    color: COLORS.text,
    fontSize: 13.5,
    fontWeight: '800',
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  disabledInput: {
    color: COLORS.muted,
  },
  textArea: {
    minHeight: 48,
    textAlignVertical: 'top',
    paddingTop: 0,
  },
  errorRow: {
    marginTop: 4,
    marginLeft: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  errorText: {
    marginLeft: 4,
    color: COLORS.danger,
    fontSize: 11,
    fontWeight: '800',
  },
  priceCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.borderBlue,
    backgroundColor: COLORS.white,
    padding: 12,
    marginBottom: 12,
  },
  priceTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tenBadge: {
    minWidth: 42,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.lightGreen,
    borderWidth: 1,
    borderColor: '#BDEBC7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  tenBadgeText: {
    color: COLORS.green,
    fontSize: 13,
    fontWeight: '900',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  priceLabel: {
    color: COLORS.text,
    fontSize: isTiny ? 11.5 : 12.5,
    fontWeight: '700',
    maxWidth: isTiny ? 130 : 180,
  },
  priceLabelStrong: {
    color: COLORS.darkNavy,
    fontWeight: '900',
  },
  dots: {
    flex: 1,
    borderBottomWidth: 1,
    borderStyle: 'dotted',
    borderColor: '#B9C5D6',
    marginHorizontal: 8,
    marginTop: 8,
  },
  priceValue: {
    color: COLORS.text,
    fontSize: isTiny ? 12 : 13,
    fontWeight: '800',
  },
  priceValueStrong: {
    color: COLORS.darkNavy,
    fontWeight: '900',
  },
  solidDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 4,
  },
  blueDottedLine: {
    borderBottomWidth: 1.5,
    borderStyle: 'dotted',
    borderColor: COLORS.blue,
    marginVertical: 3,
  },
  totalRow: {
    marginTop: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalText: {
    flex: 1,
    color: COLORS.darkNavy,
    fontSize: isTiny ? 15.5 : 17,
    fontWeight: '900',
  },
  totalAmount: {
    color: COLORS.green,
    fontSize: isTiny ? 15 : 20,
    fontWeight: '900',
    textAlign: 'right',
  },
  checkCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.borderBlue,
    backgroundColor: COLORS.white,
    padding: 12,
    marginBottom: 12,
  },
  checkGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  checkItem: {
    width: isSmall ? '100%' : '50%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 9,
    paddingRight: 8,
  },
  checkIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#BDEBC7',
    backgroundColor: '#F2FFF4',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  checkText: {
    flex: 1,
    color: COLORS.text,
    fontSize: 12.2,
    fontWeight: '700',
    lineHeight: 17,
  },
  paymentCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.borderBlue,
    backgroundColor: COLORS.white,
    padding: 12,
    marginBottom: 12,
  },
  paymentRow: {
    flexDirection: isSmall ? 'column' : 'row',
  },
  paymentOption: {
    flex: 1,
    minHeight: isSmall ? 86 : 106,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    padding: 10,
    marginBottom: isSmall ? 10 : 0,
  },
  paymentOptionGap: {
    marginRight: 10,
  },
  paymentOptionActive: {
    borderColor: COLORS.green,
    backgroundColor: '#F6FFF8',
  },
  paymentTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  paymentIconBox: {
    width: 36,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.softBlue,
  },
  paymentIconBoxActive: {
    backgroundColor: COLORS.green,
  },
  paymentTitle: {
    marginTop: 7,
    color: COLORS.darkNavy,
    fontSize: 13,
    fontWeight: '900',
  },
  paymentSubtitle: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 15,
  },
  radioOuter: {
    width: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#7C8798',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderColor: COLORS.blue,
  },
  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: COLORS.green,
  },
  realPaymentCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.borderBlue,
    backgroundColor: COLORS.white,
    padding: 12,
    marginBottom: 12,
  },
  realPaymentTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  realPaymentIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: COLORS.softBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  realPaymentTitle: {
    color: COLORS.darkNavy,
    fontSize: 15,
    fontWeight: '900',
  },
  realPaymentSub: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 11.7,
    fontWeight: '700',
  },
  upiBox: {
    borderRadius: 13,
    backgroundColor: '#F8FBFF',
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 10,
    marginBottom: 8,
  },
  infoMiniRow: {
    minHeight: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  infoMiniLabel: {
    color: COLORS.muted,
    fontSize: 11.5,
    fontWeight: '800',
  },
  infoMiniValue: {
    color: COLORS.darkNavy,
    fontSize: 12,
    fontWeight: '900',
    maxWidth: '58%',
    textAlign: 'right',
  },
  realPaymentNote: {
    borderRadius: 12,
    backgroundColor: COLORS.softBlue,
    borderWidth: 1,
    borderColor: COLORS.borderBlue,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  realPaymentNoteText: {
    flex: 1,
    marginLeft: 7,
    color: COLORS.text,
    fontSize: 11.5,
    fontWeight: '700',
    lineHeight: 16,
  },
  termsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    paddingHorizontal: 2,
  },
  checkBox: {
    width: 29,
    height: 29,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: COLORS.blue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    backgroundColor: COLORS.white,
  },
  checkBoxActive: {
    backgroundColor: COLORS.blue,
  },
  checkBoxError: {
    borderColor: COLORS.danger,
  },
  termsText: {
    flex: 1,
    color: COLORS.text,
    fontSize: 12.5,
    fontWeight: '700',
    lineHeight: 18,
  },
  linkText: {
    color: COLORS.blue,
    fontWeight: '900',
  },
  payButton: {
    minHeight: 54,
    borderRadius: 14,
    backgroundColor: COLORS.navy,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    marginBottom: 10,
    paddingHorizontal: 14,
    elevation: 4,
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.24,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 12,
  },
  payButtonDisabled: {
    opacity: 0.65,
  },
  payButtonText: {
    color: COLORS.white,
    fontSize: isTiny ? 13.5 : 15,
    fontWeight: '900',
    marginRight: 10,
    textAlign: 'center',
  },
  securityNote: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#CBEAD1',
    backgroundColor: '#F4FFF6',
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  securityIconBox: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  securityText: {
    flex: 1,
    color: COLORS.text,
    fontSize: 12.2,
    fontWeight: '700',
    lineHeight: 18,
  },
  securityGreen: {
    color: COLORS.green,
    fontWeight: '900',
  },
  successRoot: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  successSafe: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
  successContent: {
    flexGrow: 1,
    paddingHorizontal: isTiny ? 16 : 22,
    paddingTop: 26,
    paddingBottom: 28,
    alignItems: 'center',
  },
  successLogo: {
    width: isTiny ? 150 : 175,
    height: 52,
    marginBottom: 24,
  },
  successCircle: {
    width: isTiny ? 102 : 112,
    height: isTiny ? 102 : 112,
    borderRadius: isTiny ? 51 : 56,
    backgroundColor: COLORS.green,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 7,
    shadowColor: COLORS.green,
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 14,
  },
  requestCircle: {
    backgroundColor: COLORS.orange,
  },
  successTitle: {
    marginTop: 22,
    color: COLORS.darkNavy,
    fontSize: isTiny ? 23 : 27,
    fontWeight: '900',
    textAlign: 'center',
  },
  successSubtitle: {
    marginTop: 8,
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 20,
  },
  successAmountCard: {
    width: '100%',
    marginTop: 24,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.borderBlue,
    backgroundColor: COLORS.white,
    padding: 16,
  },
  successAmountLabel: {
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
  successAmount: {
    marginTop: 6,
    color: COLORS.green,
    fontSize: isTiny ? 25 : 30,
    fontWeight: '900',
    textAlign: 'center',
  },
  successDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 16,
  },
  receiptRow: {
    minHeight: 34,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  receiptLabel: {
    color: COLORS.muted,
    fontSize: 12.5,
    fontWeight: '700',
  },
  receiptValue: {
    maxWidth: '58%',
    color: COLORS.darkNavy,
    fontSize: 13,
    fontWeight: '900',
    textAlign: 'right',
  },
  successBadge: {
    borderRadius: 10,
    backgroundColor: COLORS.lightGreen,
    borderWidth: 1,
    borderColor: '#BDEBC7',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  successBadgeText: {
    color: COLORS.green,
    fontSize: 11,
    fontWeight: '900',
  },
  requestBadge: {
    backgroundColor: COLORS.orangeSoft,
    borderColor: '#F6B35F',
  },
  requestBadgeText: {
    color: COLORS.orange,
  },
  successNote: {
    width: '100%',
    marginTop: 14,
    borderRadius: 14,
    backgroundColor: COLORS.softBlue,
    borderWidth: 1,
    borderColor: COLORS.borderBlue,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  successNoteText: {
    flex: 1,
    marginLeft: 8,
    color: COLORS.text,
    fontSize: 12.5,
    fontWeight: '700',
    lineHeight: 18,
  },
  homeButton: {
    width: '100%',
    height: 55,
    borderRadius: 15,
    backgroundColor: COLORS.navy,
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  homeButtonText: {
    marginLeft: 9,
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '900',
  },
  bookingButton: {
    width: '100%',
    height: 54,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.borderBlue,
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookingButtonText: {
    marginLeft: 9,
    color: COLORS.navy,
    fontSize: 16,
    fontWeight: '900',
  },
});