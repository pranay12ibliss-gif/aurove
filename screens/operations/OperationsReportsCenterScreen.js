
// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   Image,
// } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// import { OperationsShell, PageTitle, COLORS, SHADOW } from './OperationsShared';

// const MALE_AVATAR = 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png';
// const FEMALE_AVATAR = 'https://cdn-icons-png.flaticon.com/512/4140/4140047.png';

// const REPORT_GROUPS = [
//   {
//     id: 'sales',
//     title: 'Sales Reports',
//     shortTitle: 'Sales',
//     subtitle: 'All sales related reports and performance analytics.',
//     icon: 'trending-up-outline',
//     color: '#1A79C6',
//     bg: '#EAF4FF',
//     count: '6 People',
//     managerLabel: 'Manager',
//     executiveLabel: 'Executives',
//     people: [
//       {
//         id: 'sales-manager-1',
//         name: 'Ramesh Kumar',
//         role: 'Sales Manager',
//         email: 'ramesh.kumar@aurov.com',
//         phone: '+91 98765 43210',
//         avatar: MALE_AVATAR,
//         issueTitle: 'Monthly sales target review pending',
//         issueStatus: 'In Progress',
//         issueDate: 'Today, 9:00 AM',
//         issueDesc:
//           'Sales target achievement, region wise bookings and team follow-up performance need review.',
//       },
//       {
//         id: 'sales-executive-1',
//         name: 'Anita Sharma',
//         role: 'Sales Executive',
//         email: 'anita.sharma@aurov.com',
//         phone: '+91 91234 56789',
//         avatar: FEMALE_AVATAR,
//         issueTitle: 'Customer booking follow-up issue',
//         issueStatus: 'Pending',
//         issueDate: 'Today, 9:15 AM',
//         issueDesc:
//           'Customer follow-up is pending for booking confirmation and site visit conversion update.',
//       },
//       {
//         id: 'sales-executive-2',
//         name: 'Vikash Verma',
//         role: 'Sales Executive',
//         email: 'vikash.verma@aurov.com',
//         phone: '+91 99876 54321',
//         avatar: MALE_AVATAR,
//         issueTitle: 'Site visit confirmation delay',
//         issueStatus: 'Pending',
//         issueDate: 'Yesterday, 6:00 PM',
//         issueDesc:
//           'Customer site visit confirmation is delayed. Executive needs to call and update visit status.',
//       },
//       {
//         id: 'sales-executive-3',
//         name: 'Pooja Mehta',
//         role: 'Sales Executive',
//         email: 'pooja.mehta@aurov.com',
//         phone: '+91 98765 11223',
//         avatar: FEMALE_AVATAR,
//         issueTitle: 'Lead status not updated',
//         issueStatus: 'In Review',
//         issueDate: 'Yesterday, 4:30 PM',
//         issueDesc:
//           'Assigned lead status is not updated in the system after customer interaction.',
//       },
//       {
//         id: 'sales-executive-4',
//         name: 'Arjun Singh',
//         role: 'Sales Executive',
//         email: 'arjun.singh@aurov.com',
//         phone: '+91 88990 11223',
//         avatar: MALE_AVATAR,
//         issueTitle: 'Payment follow-up pending',
//         issueStatus: 'Pending',
//         issueDate: 'May 14, 2025',
//         issueDesc:
//           'Booking payment follow-up is pending. Customer needs payment reminder and confirmation.',
//       },
//       {
//         id: 'sales-executive-5',
//         name: 'Neha Patel',
//         role: 'Sales Executive',
//         email: 'neha.patel@aurov.com',
//         phone: '+91 77665 44332',
//         avatar: FEMALE_AVATAR,
//         issueTitle: 'Booking document update required',
//         issueStatus: 'Resolved',
//         issueDate: 'May 13, 2025',
//         issueDesc:
//           'Customer booking document was missing and has been updated after follow-up.',
//       },
//     ],
//   },
//   {
//     id: 'marketing',
//     title: 'Marketing Reports',
//     shortTitle: 'Marketing',
//     subtitle: 'All marketing related reports and campaign analytics.',
//     icon: 'megaphone-outline',
//     color: '#0BA16D',
//     bg: '#E9F9F0',
//     count: '5 People',
//     managerLabel: 'Manager',
//     executiveLabel: 'Executives',
//     people: [
//       {
//         id: 'marketing-manager-1',
//         name: 'Vikram Singh',
//         role: 'Marketing Manager',
//         email: 'vikram.singh@aurov.com',
//         phone: '+91 99887 76655',
//         avatar: MALE_AVATAR,
//         issueTitle: 'Campaign budget approval pending',
//         issueStatus: 'In Review',
//         issueDate: 'Today, 8:45 AM',
//         issueDesc:
//           'Marketing campaign budget and lead source performance need approval from operations.',
//       },
//       {
//         id: 'marketing-executive-1',
//         name: 'Anjali Mehta',
//         role: 'Marketing Executive',
//         email: 'anjali.mehta@aurov.com',
//         phone: '+91 90909 12345',
//         avatar: FEMALE_AVATAR,
//         issueTitle: 'Lead source report not updated',
//         issueStatus: 'Pending',
//         issueDate: 'Yesterday, 5:30 PM',
//         issueDesc:
//           'Lead source tracking from social media campaign is not fully updated in the report.',
//       },
//       {
//         id: 'marketing-executive-2',
//         name: 'Rohit Gupta',
//         role: 'Marketing Executive',
//         email: 'rohit.gupta@aurov.com',
//         phone: '+91 93456 78901',
//         avatar: MALE_AVATAR,
//         issueTitle: 'Campaign creative pending',
//         issueStatus: 'Pending',
//         issueDate: 'Yesterday, 3:20 PM',
//         issueDesc:
//           'New campaign creative is not uploaded yet. Pending for review and publishing.',
//       },
//       {
//         id: 'marketing-executive-3',
//         name: 'Sneha Reddy',
//         role: 'Marketing Executive',
//         email: 'sneha.reddy@aurov.com',
//         phone: '+91 98760 12345',
//         avatar: FEMALE_AVATAR,
//         issueTitle: 'Website leads mismatch',
//         issueStatus: 'In Progress',
//         issueDate: 'May 14, 2025',
//         issueDesc:
//           'Website leads and CRM entries are not matching. Need verification from campaign data.',
//       },
//       {
//         id: 'marketing-executive-4',
//         name: 'Karan Shah',
//         role: 'Marketing Executive',
//         email: 'karan.shah@aurov.com',
//         phone: '+91 99881 22334',
//         avatar: MALE_AVATAR,
//         issueTitle: 'Social media report pending',
//         issueStatus: 'Pending',
//         issueDate: 'May 13, 2025',
//         issueDesc:
//           'Weekly social media engagement report is pending and needs to be submitted.',
//       },
//     ],
//   },
//   {
//     id: 'customer',
//     title: 'Customer Reports',
//     shortTitle: 'Customer',
//     subtitle: 'All customer related reports and issue analytics.',
//     icon: 'people-outline',
//     color: '#8B5CF6',
//     bg: '#F2EDFF',
//     count: '1 Person',
//     managerLabel: 'Support',
//     executiveLabel: '',
//     people: [
//       {
//         id: 'customer-support-1',
//         name: 'Karthik Rao',
//         role: 'Customer Support',
//         email: 'karthik.rao@aurov.com',
//         phone: '+91 90123 45678',
//         avatar: MALE_AVATAR,
//         issueTitle: 'Customer document issue pending',
//         issueStatus: 'Pending',
//         issueDate: 'Today, 9:15 AM',
//         issueDesc:
//           'Customer uploaded booking documents need verification and issue resolution update.',
//       },
//     ],
//   },
//   {
//     id: 'telecaller',
//     title: 'Telecaller Reports',
//     shortTitle: 'Telecaller',
//     subtitle: 'All telecaller related reports and call analytics.',
//     icon: 'headset-outline',
//     color: '#F18F35',
//     bg: '#FFF3E8',
//     count: '5 People',
//     managerLabel: 'Manager',
//     executiveLabel: 'Executives',
//     people: [
//       {
//         id: 'telecaller-manager-1',
//         name: 'Manoj Patel',
//         role: 'Telecaller Manager',
//         email: 'manoj.patel@aurov.com',
//         phone: '+91 97654 32109',
//         avatar: MALE_AVATAR,
//         issueTitle: 'Call performance review required',
//         issueStatus: 'In Progress',
//         issueDate: 'Today, 9:30 AM',
//         issueDesc:
//           'Telecaller team daily call performance and missed follow-up summary need review.',
//       },
//       {
//         id: 'telecaller-executive-1',
//         name: 'Pooja Sharma',
//         role: 'Telecaller Executive',
//         email: 'pooja.sharma@aurov.com',
//         phone: '+91 99876 54321',
//         avatar: FEMALE_AVATAR,
//         issueTitle: 'Lead callback pending',
//         issueStatus: 'Pending',
//         issueDate: 'Yesterday, 6:45 PM',
//         issueDesc:
//           'Some assigned leads have pending callbacks and follow-up remarks are not updated.',
//       },
//       {
//         id: 'telecaller-executive-2',
//         name: 'Rahul Yadav',
//         role: 'Telecaller Executive',
//         email: 'rahul.yadav@aurov.com',
//         phone: '+91 98761 23450',
//         avatar: MALE_AVATAR,
//         issueTitle: 'Missed call follow-up pending',
//         issueStatus: 'Pending',
//         issueDate: 'Yesterday, 5:20 PM',
//         issueDesc:
//           'Missed calls list needs callback and customer response update in the system.',
//       },
//       {
//         id: 'telecaller-executive-3',
//         name: 'Nisha Verma',
//         role: 'Telecaller Executive',
//         email: 'nisha.verma@aurov.com',
//         phone: '+91 91230 45678',
//         avatar: FEMALE_AVATAR,
//         issueTitle: 'Lead remarks missing',
//         issueStatus: 'In Review',
//         issueDate: 'May 14, 2025',
//         issueDesc:
//           'Lead interaction remarks are missing for multiple customer calls.',
//       },
//       {
//         id: 'telecaller-executive-4',
//         name: 'Amit Joshi',
//         role: 'Telecaller Executive',
//         email: 'amit.joshi@aurov.com',
//         phone: '+91 94444 77889',
//         avatar: MALE_AVATAR,
//         issueTitle: 'Call summary not submitted',
//         issueStatus: 'Pending',
//         issueDate: 'May 13, 2025',
//         issueDesc:
//           'Daily call summary report is not submitted. Need to update completed and pending calls.',
//       },
//     ],
//   },
// ];

// export default function OperationsReportsCenterScreen({ navigation }) {
//   const [selectedGroup, setSelectedGroup] = useState(null);
//   const [selectedPerson, setSelectedPerson] = useState(null);

//   const activeGroup = selectedGroup
//     ? REPORT_GROUPS.find(group => group.id === selectedGroup)
//     : null;

//   const activePerson = selectedPerson;

//   const handleBack = () => {
//     if (activePerson) {
//       setSelectedPerson(null);
//       return;
//     }

//     if (activeGroup) {
//       setSelectedGroup(null);
//     }
//   };

//   const managerPeople = activeGroup
//     ? activeGroup.people.filter(
//         person =>
//           person.role.toLowerCase().includes('manager') ||
//           person.role.toLowerCase().includes('support')
//       )
//     : [];

//   const executivePeople = activeGroup
//     ? activeGroup.people.filter(
//         person =>
//           !person.role.toLowerCase().includes('manager') &&
//           !person.role.toLowerCase().includes('support')
//       )
//     : [];

//   return (
//     <OperationsShell navigation={navigation} active="Reports">
//       {!activeGroup && !activePerson ? (
//         <>
//           <PageTitle
//             title="Reports Center"
//             subtitle="All operational reports and analytics."
//           />

//           <View style={styles.categoryGrid}>
//             {REPORT_GROUPS.map(group => (
//               <TouchableOpacity
//                 key={group.id}
//                 activeOpacity={0.85}
//                 style={[
//                   styles.reportCategoryCard,
//                   {
//                     borderColor: group.color + '26',
//                     backgroundColor: group.bg,
//                   },
//                 ]}
//                 onPress={() => setSelectedGroup(group.id)}
//               >
//                 <View style={styles.categoryIconBox}>
//                   <Ionicons name={group.icon} size={24} color={group.color} />
//                 </View>

//                 <Text style={styles.categoryTitle}>{group.shortTitle}</Text>
//                 <Text style={styles.categorySubTitle}>Reports</Text>

//                 <View
//                   style={[
//                     styles.countPill,
//                     { backgroundColor: group.color + '14' },
//                   ]}
//                 >
//                   <Text style={[styles.countText, { color: group.color }]}>
//                     {group.count}
//                   </Text>
//                 </View>
//               </TouchableOpacity>
//             ))}
//           </View>

//           <View style={styles.glanceCard}>
//             <View style={styles.glanceLeft}>
//               <Text style={styles.glanceTitle}>Reports at a Glance</Text>
//               <Text style={styles.glanceDesc}>
//                 Access and analyze key reports across all departments.
//               </Text>
//             </View>

//             <View style={styles.glanceIconBox}>
//               <Ionicons
//                 name="document-text-outline"
//                 size={42}
//                 color="#B9D8FF"
//               />
//             </View>
//           </View>

//           <View style={styles.quickStatsRow}>
//             <View style={styles.quickStatCard}>
//               <Text style={styles.quickStatValue}>17</Text>
//               <Text style={styles.quickStatLabel}>Total People</Text>
//             </View>

//             <View style={styles.quickStatCard}>
//               <Text style={styles.quickStatValue}>4</Text>
//               <Text style={styles.quickStatLabel}>Departments</Text>
//             </View>

//             <View style={styles.quickStatCard}>
//               <Text style={styles.quickStatValue}>Today</Text>
//               <Text style={styles.quickStatLabel}>Latest Issue</Text>
//             </View>
//           </View>
//         </>
//       ) : null}

//       {activeGroup && !activePerson ? (
//         <>
//           <View style={styles.groupHeader}>
//             <TouchableOpacity
//               activeOpacity={0.75}
//               style={styles.backBtn}
//               onPress={handleBack}
//             >
//               <Ionicons name="arrow-back" size={20} color={COLORS.navy} />
//             </TouchableOpacity>

//             <View style={[styles.groupIcon, { backgroundColor: activeGroup.bg }]}>
//               <Ionicons
//                 name={activeGroup.icon}
//                 size={24}
//                 color={activeGroup.color}
//               />
//             </View>

//             <View style={styles.groupHeaderText}>
//               <Text style={styles.groupTitle}>{activeGroup.title}</Text>
//               <Text style={styles.groupSubtitle}>{activeGroup.subtitle}</Text>
//             </View>
//           </View>

//           <View style={styles.roleCountRow}>
//             <View style={[styles.roleCountBox, { backgroundColor: '#EAF4FF' }]}>
//               <Text style={[styles.roleCountLabel, { color: '#1A79C6' }]}>
//                 {activeGroup.managerLabel || 'Manager'}
//               </Text>
//               <Text style={[styles.roleCountValue, { color: '#1A79C6' }]}>
//                 {managerPeople.length}
//               </Text>
//             </View>

//             {activeGroup.executiveLabel ? (
//               <View style={[styles.roleCountBox, { backgroundColor: '#E9F9F0' }]}>
//                 <Text style={[styles.roleCountLabel, { color: '#0BA16D' }]}>
//                   {activeGroup.executiveLabel}
//                 </Text>
//                 <Text style={[styles.roleCountValue, { color: '#0BA16D' }]}>
//                   {executivePeople.length}
//                 </Text>
//               </View>
//             ) : null}
//           </View>

//           {managerPeople.length ? (
//             <Text style={styles.sectionTitle}>{activeGroup.managerLabel}</Text>
//           ) : null}

//           {managerPeople.map(person => (
//             <PersonCard
//               key={person.id}
//               person={person}
//               activeGroup={activeGroup}
//               onPress={() => setSelectedPerson(person)}
//             />
//           ))}

//           {executivePeople.length ? (
//             <Text style={styles.sectionTitle}>{activeGroup.executiveLabel}</Text>
//           ) : null}

//           {executivePeople.map(person => (
//             <PersonCard
//               key={person.id}
//               person={person}
//               activeGroup={activeGroup}
//               onPress={() => setSelectedPerson(person)}
//             />
//           ))}
//         </>
//       ) : null}

//       {activeGroup && activePerson ? (
//         <>
//           <View style={styles.detailTopHeader}>
//             <TouchableOpacity
//               activeOpacity={0.75}
//               style={styles.backBtn}
//               onPress={handleBack}
//             >
//               <Ionicons name="arrow-back" size={20} color={COLORS.navy} />
//             </TouchableOpacity>

//             <Text style={styles.detailScreenTitle}>
//               {activePerson.role.toLowerCase().includes('manager')
//                 ? 'Manager Details'
//                 : activePerson.role.toLowerCase().includes('support')
//                 ? 'Support Details'
//                 : 'Executive Details'}
//             </Text>
//           </View>

//           <View style={styles.profileCard}>
//             <Image source={{ uri: activePerson.avatar }} style={styles.bigAvatar} />

//             <View style={styles.profileInfo}>
//               <View style={styles.nameRow}>
//                 <Text style={styles.detailPersonName}>{activePerson.name}</Text>
//                 <View
//                   style={[
//                     styles.rolePill,
//                     { backgroundColor: activeGroup.color + '14' },
//                   ]}
//                 >
//                   <Text style={[styles.rolePillText, { color: activeGroup.color }]}>
//                     {activePerson.role}
//                   </Text>
//                 </View>
//               </View>

//               <Text style={styles.personRole}>{activePerson.role}</Text>

//               <View style={styles.contactRow}>
//                 <Ionicons name="call-outline" size={13} color={COLORS.muted} />
//                 <Text style={styles.contactText}>{activePerson.phone}</Text>
//               </View>

//               <View style={styles.contactRow}>
//                 <Ionicons name="mail-outline" size={13} color={COLORS.muted} />
//                 <Text style={styles.contactText}>{activePerson.email}</Text>
//               </View>
//             </View>
//           </View>

//           <Text style={styles.sectionTitle}>Current Issue</Text>

//           <View style={styles.issueCard}>
//             <View style={styles.issueTopRow}>
//               <View style={[styles.issueIcon, { backgroundColor: activeGroup.bg }]}>
//                 <Ionicons
//                   name="alert-circle-outline"
//                   size={22}
//                   color={activeGroup.color}
//                 />
//               </View>

//               <View style={styles.issueInfo}>
//                 <Text style={styles.issueTitle}>{activePerson.issueTitle}</Text>
//                 <Text style={styles.issueDate}>Reported: {activePerson.issueDate}</Text>
//               </View>

//               <View
//                 style={[
//                   styles.statusPill,
//                   { backgroundColor: getStatusBg(activePerson.issueStatus) },
//                 ]}
//               >
//                 <Text
//                   style={[
//                     styles.statusText,
//                     { color: getStatusColor(activePerson.issueStatus) },
//                   ]}
//                 >
//                   {activePerson.issueStatus}
//                 </Text>
//               </View>
//             </View>

//             <Text style={styles.issueTextOnly}>{activePerson.issueDesc}</Text>
//           </View>
//         </>
//       ) : null}
//     </OperationsShell>
//   );
// }

// function PersonCard({ person, activeGroup, onPress }) {
//   return (
//     <TouchableOpacity
//       activeOpacity={0.85}
//       style={styles.personCard}
//       onPress={onPress}
//     >
//       <Image source={{ uri: person.avatar }} style={styles.avatar} />

//       <View style={styles.personInfo}>
//         <View style={styles.nameRow}>
//           <Text style={styles.personName}>{person.name}</Text>
//           <View
//             style={[
//               styles.rolePill,
//               { backgroundColor: activeGroup.color + '14' },
//             ]}
//           >
//             <Text style={[styles.rolePillText, { color: activeGroup.color }]}>
//               {person.role}
//             </Text>
//           </View>
//         </View>

//         <Text style={styles.personRole}>{person.role}</Text>

//         <View style={styles.personIssueRow}>
//           <Text style={[styles.issueSmallText, { color: getStatusColor(person.issueStatus) }]}>
//             Issue
//           </Text>
//           <Text style={styles.issueSmallDate}>{person.issueDate}</Text>
//         </View>
//       </View>

//       <Ionicons name="chevron-forward" size={20} color={COLORS.muted} />
//     </TouchableOpacity>
//   );
// }

// const getStatusBg = status => {
//   if (status === 'Pending') return '#FFF3E8';
//   if (status === 'In Review') return '#EEF4FF';
//   if (status === 'In Progress') return '#EAF4FF';
//   if (status === 'Resolved') return '#E9F9F0';
//   return '#F5F7FB';
// };

// const getStatusColor = status => {
//   if (status === 'Pending') return '#F18F35';
//   if (status === 'In Review') return '#3669C9';
//   if (status === 'In Progress') return '#1A79C6';
//   if (status === 'Resolved') return '#0BA16D';
//   return COLORS.muted;
// };

// const styles = StyleSheet.create({
//   categoryGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     marginTop: 8,
//     marginBottom: 24,
//   },

//   reportCategoryCard: {
//     width: '48%',
//     minHeight: 145,
//     borderRadius: 16,
//     borderWidth: 1,
//     paddingHorizontal: 10,
//     paddingVertical: 14,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 12,
//     ...SHADOW,
//   },

//   categoryIconBox: {
//     width: 54,
//     height: 54,
//     borderRadius: 19,
//     backgroundColor: COLORS.white,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 10,
//   },

//   categoryTitle: {
//     fontSize: 12,
//     fontWeight: '900',
//     color: COLORS.navy,
//     textAlign: 'center',
//   },

//   categorySubTitle: {
//     fontSize: 12,
//     fontWeight: '900',
//     color: COLORS.navy,
//     textAlign: 'center',
//     marginTop: 1,
//   },

//   countPill: {
//     marginTop: 8,
//     paddingHorizontal: 10,
//     paddingVertical: 4,
//     borderRadius: 999,
//   },

//   countText: {
//     fontSize: 10,
//     fontWeight: '900',
//   },

//   glanceCard: {
//     marginTop: 4,
//     backgroundColor: '#EAF4FF',
//     borderRadius: 16,
//     borderWidth: 1,
//     borderColor: '#D7E9FF',
//     padding: 18,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     ...SHADOW,
//   },

//   glanceLeft: {
//     flex: 1,
//     paddingRight: 12,
//   },

//   glanceTitle: {
//     fontSize: 15,
//     fontWeight: '900',
//     color: COLORS.navy,
//   },

//   glanceDesc: {
//     fontSize: 11.5,
//     color: COLORS.text,
//     lineHeight: 18,
//     marginTop: 8,
//     fontWeight: '600',
//   },

//   glanceIconBox: {
//     width: 74,
//     height: 74,
//     borderRadius: 18,
//     backgroundColor: '#F6FBFF',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   quickStatsRow: {
//     flexDirection: 'row',
//     gap: 10,
//     marginTop: 16,
//   },

//   quickStatCard: {
//     flex: 1,
//     backgroundColor: COLORS.white,
//     borderRadius: 14,
//     borderWidth: 1,
//     borderColor: COLORS.line,
//     paddingVertical: 14,
//     paddingHorizontal: 8,
//     alignItems: 'center',
//     ...SHADOW,
//   },

//   quickStatValue: {
//     fontSize: 15,
//     fontWeight: '900',
//     color: COLORS.navy,
//   },

//   quickStatLabel: {
//     fontSize: 9.5,
//     color: COLORS.muted,
//     fontWeight: '700',
//     marginTop: 4,
//     textAlign: 'center',
//   },

//   groupHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 18,
//   },

//   backBtn: {
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     backgroundColor: '#F3F6FB',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 10,
//   },

//   groupIcon: {
//     width: 54,
//     height: 54,
//     borderRadius: 22,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 12,
//   },

//   groupHeaderText: {
//     flex: 1,
//   },

//   groupTitle: {
//     fontSize: 18,
//     fontWeight: '900',
//     color: COLORS.navy,
//   },

//   groupSubtitle: {
//     fontSize: 11.5,
//     color: COLORS.text,
//     marginTop: 3,
//     lineHeight: 17,
//     fontWeight: '600',
//   },

//   roleCountRow: {
//     flexDirection: 'row',
//     gap: 12,
//     marginBottom: 18,
//   },

//   roleCountBox: {
//     flex: 1,
//     borderRadius: 12,
//     paddingVertical: 12,
//     paddingHorizontal: 14,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   roleCountLabel: {
//     fontSize: 12,
//     fontWeight: '900',
//   },

//   roleCountValue: {
//     fontSize: 13,
//     fontWeight: '900',
//   },

//   sectionTitle: {
//     fontSize: 15,
//     fontWeight: '900',
//     color: COLORS.navy,
//     marginBottom: 10,
//     marginTop: 4,
//   },

//   personCard: {
//     backgroundColor: COLORS.white,
//     borderRadius: 16,
//     borderWidth: 1,
//     borderColor: COLORS.line,
//     padding: 13,
//     marginBottom: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     ...SHADOW,
//   },

//   avatar: {
//     width: 52,
//     height: 52,
//     borderRadius: 26,
//     marginRight: 12,
//     backgroundColor: '#EEF3FA',
//   },

//   personInfo: {
//     flex: 1,
//   },

//   nameRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     flexWrap: 'wrap',
//     gap: 6,
//   },

//   personName: {
//     fontSize: 13.5,
//     fontWeight: '900',
//     color: COLORS.navy,
//   },

//   rolePill: {
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 999,
//   },

//   rolePillText: {
//     fontSize: 9,
//     fontWeight: '900',
//   },

//   personRole: {
//     fontSize: 11.5,
//     color: COLORS.text,
//     fontWeight: '700',
//     marginTop: 3,
//   },

//   personIssueRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginTop: 7,
//   },

//   issueSmallText: {
//     fontSize: 10,
//     fontWeight: '900',
//   },

//   issueSmallDate: {
//     fontSize: 9.5,
//     color: COLORS.muted,
//     fontWeight: '700',
//   },

//   detailTopHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 14,
//   },

//   detailScreenTitle: {
//     fontSize: 18,
//     fontWeight: '900',
//     color: COLORS.navy,
//   },

//   profileCard: {
//     backgroundColor: COLORS.white,
//     borderRadius: 16,
//     borderWidth: 1,
//     borderColor: COLORS.line,
//     padding: 14,
//     marginBottom: 16,
//     flexDirection: 'row',
//     alignItems: 'center',
//     ...SHADOW,
//   },

//   bigAvatar: {
//     width: 72,
//     height: 72,
//     borderRadius: 36,
//     marginRight: 14,
//     backgroundColor: '#EEF3FA',
//   },

//   profileInfo: {
//     flex: 1,
//   },

//   detailPersonName: {
//     fontSize: 16,
//     fontWeight: '900',
//     color: COLORS.navy,
//   },

//   contactRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 6,
//     gap: 6,
//   },

//   contactText: {
//     fontSize: 11,
//     color: COLORS.muted,
//     fontWeight: '700',
//   },

//   issueCard: {
//     backgroundColor: COLORS.white,
//     borderRadius: 16,
//     borderWidth: 1,
//     borderColor: COLORS.line,
//     padding: 14,
//     marginBottom: 12,
//     ...SHADOW,
//   },

//   issueTopRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },

//   issueIcon: {
//     width: 42,
//     height: 42,
//     borderRadius: 21,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 10,
//   },

//   issueInfo: {
//     flex: 1,
//   },

//   issueTitle: {
//     fontSize: 13,
//     fontWeight: '900',
//     color: COLORS.navy,
//   },

//   issueDate: {
//     fontSize: 10,
//     color: COLORS.muted,
//     fontWeight: '700',
//     marginTop: 3,
//   },

//   statusPill: {
//     paddingHorizontal: 8,
//     paddingVertical: 5,
//     borderRadius: 999,
//   },

//   statusText: {
//     fontSize: 9,
//     fontWeight: '900',
//   },

//   issueTextOnly: {
//     fontSize: 12,
//     color: COLORS.text,
//     lineHeight: 19,
//     fontWeight: '600',
//     marginTop: 12,
//     paddingTop: 12,
//     borderTopWidth: 1,
//     borderTopColor: '#F0F3F8',
//   },
// });



import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

import { useApp } from '../../context/AppContext';
import { OperationsShell, PageTitle, COLORS, SHADOW } from './OperationsShared';

const MALE_AVATAR = 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png';
const FEMALE_AVATAR = 'https://cdn-icons-png.flaticon.com/512/4140/4140047.png';

const ISSUE_KEYS = [
  'ME_EXECUTIVE_ISSUES',
  'SE_EXECUTIVE_ISSUES',
  'TE_EXECUTIVE_ISSUES',
  'MM_EXECUTIVE_ISSUES',
  'SM_EXECUTIVE_ISSUES',
  'TM_EXECUTIVE_ISSUES',
  'ADMIN_EXECUTIVE_ISSUES',
  'OPERATIONS_ISSUES',
  'OH_ISSUES',
  'CUSTOMER_ISSUES',
  'CUSTOMER_SUPPORT_TICKETS',
  'EXECUTIVE_REPORTED_ISSUES',
  'EMPLOYEE_REPORTED_ISSUES',
];

const EMPLOYEE_KEYS = [
  'AUROV_EMPLOYEES',
  'EMPLOYEES',
  'ADMIN_EMPLOYEES',
  'HR_EMPLOYEES',
  'OPERATION_EMPLOYEES',
  'MM_EXECUTIVES',
  'SM_EXECUTIVES',
  'TM_EXECUTIVES',
];

const CUSTOMER_KEYS = [
  'AUROV_CUSTOMERS',
  'CUSTOMERS',
  'CUSTOMER_PROFILES',
];

const REPORT_GROUPS = [
  {
    id: 'sales',
    title: 'Sales Reports',
    shortTitle: 'Sales',
    subtitle: 'All sales related reports and performance analytics.',
    icon: 'trending-up-outline',
    color: '#1A79C6',
    bg: '#EAF4FF',
    managerLabel: 'Manager',
    executiveLabel: 'Executives',
  },
  {
    id: 'marketing',
    title: 'Marketing Reports',
    shortTitle: 'Marketing',
    subtitle: 'All marketing related reports and campaign analytics.',
    icon: 'megaphone-outline',
    color: '#0BA16D',
    bg: '#E9F9F0',
    managerLabel: 'Manager',
    executiveLabel: 'Executives',
  },
  {
    id: 'customer',
    title: 'Customer Reports',
    shortTitle: 'Customer',
    subtitle: 'All customer related reports and issue analytics.',
    icon: 'people-outline',
    color: '#8B5CF6',
    bg: '#F2EDFF',
    managerLabel: 'Support',
    executiveLabel: '',
  },
  {
    id: 'telecaller',
    title: 'Telecaller Reports',
    shortTitle: 'Telecaller',
    subtitle: 'All telecaller related reports and call analytics.',
    icon: 'headset-outline',
    color: '#F18F35',
    bg: '#FFF3E8',
    managerLabel: 'Manager',
    executiveLabel: 'Executives',
  },
];

function toText(value, fallback = '') {
  if (value === null || value === undefined) return fallback;
  if (typeof value === 'string') return value;
  if (typeof value === 'number') return String(value);
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';

  if (typeof value === 'object') {
    return (
      value.name ||
      value.employeeName ||
      value.executiveName ||
      value.customerName ||
      value.senderName ||
      value.title ||
      value.subject ||
      value.id ||
      fallback
    );
  }

  return String(value);
}

function cleanText(value, fallback = '') {
  const text = toText(value, fallback).trim();
  return text || fallback;
}

function normalizeSearchText(value = '') {
  return cleanText(value).toLowerCase().replace(/\s+/g, ' ');
}

function safeParse(raw, fallback) {
  try {
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

function extractArrayPayload(parsed) {
  if (Array.isArray(parsed)) return parsed;
  if (!parsed || typeof parsed !== 'object') return [];

  const arrays = [
    parsed.items,
    parsed.data,
    parsed.records,
    parsed.rows,
    parsed.employees,
    parsed.executives,
    parsed.staff,
    parsed.users,
    parsed.customers,
    parsed.issues,
    parsed.issueRequests,
    parsed.requests,
    parsed.tickets,
    parsed.supportTickets,
  ].filter(Array.isArray);

  if (!arrays.length) return [];

  return arrays.sort((a, b) => b.length - a.length)[0];
}

async function readJsonArray(key) {
  try {
    const raw = await AsyncStorage.getItem(key);
    const parsed = safeParse(raw, []);
    const rows = extractArrayPayload(parsed);

    return Array.isArray(rows) ? rows : [];
  } catch (error) {
    return [];
  }
}

async function readManyArrays(keys = []) {
  const rows = [];

  await Promise.all(
    Array.from(new Set(keys)).map(async key => {
      const items = await readJsonArray(key);
      items.forEach((item, index) => {
        rows.push({
          ...item,
          sourceKey: item.sourceKey || key,
          sourceIndex: item.sourceIndex ?? index,
        });
      });
    })
  );

  return rows;
}

function getRole(value = {}) {
  return cleanText(
    value.role ||
      value.employeeRole ||
      value.executiveRole ||
      value.senderRole ||
      value.designation ||
      value.department,
    'Employee'
  );
}

function getGroupFromRole(role = '', department = '', source = '') {
  const text = normalizeSearchText(`${role} ${department} ${source}`);

  if (text.includes('sales')) return 'sales';
  if (text.includes('marketing')) return 'marketing';
  if (text.includes('tele') || text.includes('crm')) return 'telecaller';
  if (text.includes('customer') || text.includes('support')) return 'customer';

  return '';
}

function normalizeStatus(status = '') {
  const value = normalizeSearchText(status);

  if (
    value.includes('resolved') ||
    value.includes('closed') ||
    value.includes('completed') ||
    value.includes('done') ||
    value.includes('approved')
  ) {
    return 'Resolved';
  }

  if (
    value.includes('progress') ||
    value.includes('review') ||
    value.includes('working') ||
    value.includes('process')
  ) {
    return 'In Progress';
  }

  if (
    value.includes('rejected') ||
    value.includes('declined') ||
    value.includes('failed')
  ) {
    return 'Rejected';
  }

  return 'Open';
}

function getStatusMeta(status = '') {
  const value = normalizeStatus(status);

  if (value === 'Resolved') {
    return {
      label: 'Resolved',
      color: '#00A86B',
      bg: '#EAF8F0',
      icon: 'checkmark-circle-outline',
    };
  }

  if (value === 'In Progress') {
    return {
      label: 'In Progress',
      color: '#1A79C6',
      bg: '#EAF4FF',
      icon: 'sync-circle-outline',
    };
  }

  if (value === 'Rejected') {
    return {
      label: 'Rejected',
      color: '#D92D20',
      bg: '#FDECEC',
      icon: 'close-circle-outline',
    };
  }

  return {
    label: 'Open',
    color: '#F18F35',
    bg: '#FFF3E8',
    icon: 'alert-circle-outline',
  };
}

function formatDateTime(value) {
  const date = value ? new Date(value) : null;

  if (!date || Number.isNaN(date.getTime())) {
    return cleanText(value, 'Today');
  }

  const today = new Date();
  const sameDay =
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear();

  const time = date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (sameDay) return `Today, ${time}`;

  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function normalizePerson(value = {}, fallbackRole = 'Employee') {
  const role = cleanText(getRole(value), fallbackRole);
  const group = getGroupFromRole(role, value.department, value.source);

  const name = cleanText(
    value.name ||
      value.employeeName ||
      value.executiveName ||
      value.senderName ||
      value.customerName,
    role
  );

  const id = cleanText(
    value.id ||
      value.employeeId ||
      value.executiveId ||
      value.staffId ||
      value.customerId ||
      value.senderId ||
      value.email ||
      value.phone ||
      name,
    `${role}-${name}`
  );

  return {
    ...value,
    id,
    employeeId: cleanText(value.employeeId || value.executiveId || value.staffId || id, id),
    executiveId: cleanText(value.executiveId || value.employeeId || value.staffId || id, id),
    customerId: cleanText(value.customerId || value.senderId || id, ''),
    name,
    employeeName: cleanText(value.employeeName || value.executiveName || name, name),
    executiveName: cleanText(value.executiveName || value.employeeName || name, name),
    customerName: cleanText(value.customerName || name, name),
    role,
    designation: cleanText(value.designation || role, role),
    department: cleanText(value.department, group ? group.charAt(0).toUpperCase() + group.slice(1) : role),
    reportGroup: cleanText(value.reportGroup || group, group),
    email: cleanText(value.email || value.employeeEmail || value.customerEmail, ''),
    phone: cleanText(value.phone || value.mobile || value.customerPhone, ''),
    avatar:
      value.avatar ||
      value.photo ||
      value.image ||
      (name.toLowerCase().includes('pooja') ||
      name.toLowerCase().includes('anita') ||
      name.toLowerCase().includes('sneha') ||
      name.toLowerCase().includes('neha')
        ? FEMALE_AVATAR
        : MALE_AVATAR),
  };
}

function normalizeIssue(value = {}) {
  const role = getRole(value);
  const group = cleanText(
    value.reportGroup || value.group || value.system,
    getGroupFromRole(role, value.department, value.sourceKey || value.source)
  );

  const reporterName = cleanText(
    value.employeeName ||
      value.executiveName ||
      value.reportedBy ||
      value.senderName ||
      value.customerName ||
      value.name,
    group === 'customer' ? 'Customer' : 'Employee'
  );

  const reporterId = cleanText(
    value.employeeId ||
      value.executiveId ||
      value.staffId ||
      value.senderId ||
      value.customerId ||
      value.userId ||
      value.id,
    reporterName
  );

  const id = cleanText(
    value.id || value.issueId || value.ticketId || value.requestId,
    `${reporterId}-${value.createdAt || value.reportedAt || Date.now()}`
  );

  return {
    ...value,
    id,
    issueId: cleanText(value.issueId || value.ticketId || value.requestId || id, id),
    employeeId: cleanText(value.employeeId || value.executiveId || value.staffId || reporterId, reporterId),
    executiveId: cleanText(value.executiveId || value.employeeId || value.staffId || reporterId, reporterId),
    customerId: cleanText(value.customerId || value.senderId || (group === 'customer' ? reporterId : ''), ''),
    senderId: cleanText(value.senderId || value.customerId || reporterId, reporterId),

    employeeName: cleanText(value.employeeName || value.executiveName || reporterName, reporterName),
    executiveName: cleanText(value.executiveName || value.employeeName || reporterName, reporterName),
    customerName: cleanText(value.customerName || (group === 'customer' ? reporterName : ''), ''),
    senderName: cleanText(value.senderName || value.customerName || reporterName, reporterName),
    reportedBy: cleanText(value.reportedBy || reporterName, reporterName),

    role,
    employeeRole: role,
    executiveRole: cleanText(value.executiveRole || role, role),
    senderRole: cleanText(value.senderRole || role, role),
    department: cleanText(value.department, group ? group.charAt(0).toUpperCase() + group.slice(1) : role),
    reportGroup: group,
    system: group,

    title: cleanText(value.title || value.subject || value.issueTitle || value.heading, 'Reported Issue'),
    subject: cleanText(value.subject || value.title || value.issueTitle, 'Reported Issue'),
    category: cleanText(value.category || value.type || value.issueType, 'Work Issue'),
    priority: cleanText(value.priority, 'Medium'),
    message: cleanText(value.message || value.description || value.details || value.issue || value.reason, 'No issue message provided.'),
    description: cleanText(value.description || value.message || value.details || value.issue || value.reason, 'No issue message provided.'),

    sendTo: cleanText(value.sendTo || value.sentTo || value.to, 'Admin'),
    sentTo: cleanText(value.sentTo || value.sendTo || value.to, 'Admin'),
    status: normalizeStatus(value.status),
    response: cleanText(value.response || value.reply || value.managerNote || value.adminNote || value.ohResponse, ''),
    createdAt: value.createdAt || value.reportedAt || value.submittedAt || new Date().toISOString(),
    updatedAt: value.updatedAt || value.reviewedAt || '',
    email: cleanText(value.email || value.employeeEmail || value.customerEmail, ''),
    phone: cleanText(value.phone || value.mobile || value.customerPhone, ''),
  };
}

function getIssueKey(item = {}) {
  return cleanText(item.id || item.issueId || `${item.employeeId || item.customerId || ''}-${item.createdAt || ''}`, '');
}

function uniqueBy(rows = [], keyGetter) {
  const map = new Map();

  rows.filter(Boolean).forEach(item => {
    const key = keyGetter(item);

    if (!key) return;

    if (!map.has(key)) {
      map.set(key, item);
      return;
    }

    const old = map.get(key);
    const oldTime = new Date(old.updatedAt || old.createdAt || 0).getTime() || 0;
    const newTime = new Date(item.updatedAt || item.createdAt || 0).getTime() || 0;

    map.set(key, newTime >= oldTime ? { ...old, ...item } : { ...item, ...old });
  });

  return Array.from(map.values());
}

function personMatchesIssue(person = {}, issue = {}) {
  const pIds = [
    person.id,
    person.employeeId,
    person.executiveId,
    person.staffId,
    person.customerId,
    person.email,
    person.phone,
    person.name,
    person.employeeName,
    person.executiveName,
    person.customerName,
  ]
    .map(item => normalizeSearchText(item))
    .filter(Boolean);

  const iIds = [
    issue.employeeId,
    issue.executiveId,
    issue.staffId,
    issue.customerId,
    issue.senderId,
    issue.email,
    issue.phone,
    issue.employeeName,
    issue.executiveName,
    issue.customerName,
    issue.senderName,
    issue.reportedBy,
  ]
    .map(item => normalizeSearchText(item))
    .filter(Boolean);

  return pIds.some(item => iIds.includes(item));
}

function buildPeople(employees = [], customers = [], issues = []) {
  const employeePeople = employees
    .map(item => normalizePerson(item))
    .filter(item => ['sales', 'marketing', 'telecaller'].includes(item.reportGroup));

  const customerPeople = customers.map(item =>
    normalizePerson({
      ...item,
      role: 'Customer Support',
      department: 'Customer',
      reportGroup: 'customer',
    })
  );

  const issuePeople = issues.map(issue =>
    normalizePerson({
      id: issue.employeeId || issue.customerId || issue.senderId || issue.id,
      employeeId: issue.employeeId,
      executiveId: issue.executiveId,
      customerId: issue.customerId || issue.senderId,
      name: issue.employeeName || issue.executiveName || issue.customerName || issue.senderName,
      employeeName: issue.employeeName || issue.executiveName || issue.customerName || issue.senderName,
      executiveName: issue.executiveName || issue.employeeName || issue.senderName,
      customerName: issue.customerName || issue.senderName,
      role: issue.employeeRole || issue.executiveRole || issue.senderRole || issue.role,
      department: issue.department,
      reportGroup: issue.reportGroup,
      phone: issue.phone,
      email: issue.email,
    })
  );

  return uniqueBy(
    [...employeePeople, ...customerPeople, ...issuePeople],
    person =>
      `${person.reportGroup}|${normalizeSearchText(
        person.employeeId ||
          person.executiveId ||
          person.customerId ||
          person.email ||
          person.phone ||
          person.name
      )}`
  );
}

function latestIssueForPerson(person, issues) {
  const personIssues = issues
    .filter(issue => personMatchesIssue(person, issue))
    .sort((a, b) => {
      const first = new Date(a.createdAt || 0).getTime() || 0;
      const second = new Date(b.createdAt || 0).getTime() || 0;
      return second - first;
    });

  return personIssues[0] || null;
}

export default function OperationsReportsCenterScreen({ navigation }) {
  const app = useApp();

  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [storageIssues, setStorageIssues] = useState([]);
  const [storageEmployees, setStorageEmployees] = useState([]);
  const [storageCustomers, setStorageCustomers] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);

    try {
      const [issues, employees, customers] = await Promise.all([
        readManyArrays(ISSUE_KEYS),
        readManyArrays(EMPLOYEE_KEYS),
        readManyArrays(CUSTOMER_KEYS),
      ]);

      setStorageIssues(issues);
      setStorageEmployees(employees);
      setStorageCustomers(customers);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const allIssues = useMemo(() => {
    return uniqueBy(
      [
        ...(Array.isArray(app?.issueRequests) ? app.issueRequests : []),
        ...(Array.isArray(app?.issues) ? app.issues : []),
        ...(Array.isArray(app?.executiveIssues) ? app.executiveIssues : []),
        ...storageIssues,
      ].map(normalizeIssue),
      getIssueKey
    );
  }, [app?.issueRequests, app?.issues, app?.executiveIssues, storageIssues]);

  const allPeople = useMemo(() => {
    const employees = [
      ...(Array.isArray(app?.employees) ? app.employees : []),
      ...storageEmployees,
    ];

    const customers = [
      ...(Array.isArray(app?.customers) ? app.customers : []),
      ...storageCustomers,
    ];

    return buildPeople(employees, customers, allIssues);
  }, [allIssues, app?.customers, app?.employees, storageCustomers, storageEmployees]);

  const groups = useMemo(() => {
    return REPORT_GROUPS.map(group => {
      const people = allPeople.filter(person => person.reportGroup === group.id);
      const issues = allIssues.filter(issue => issue.reportGroup === group.id);

      return {
        ...group,
        people,
        issues,
        count: `${people.length} ${people.length === 1 ? 'Person' : 'People'}`,
      };
    });
  }, [allIssues, allPeople]);

  const activeGroup = selectedGroupId
    ? groups.find(group => group.id === selectedGroupId)
    : null;

  const activePerson = selectedPerson;

  const activePersonIssues = useMemo(() => {
    if (!activePerson) return [];

    return allIssues
      .filter(issue => personMatchesIssue(activePerson, issue))
      .sort((a, b) => {
        const first = new Date(a.createdAt || 0).getTime() || 0;
        const second = new Date(b.createdAt || 0).getTime() || 0;
        return second - first;
      });
  }, [activePerson, allIssues]);

  const totalPeople = allPeople.length;
  const totalDepartments = groups.filter(group => group.people.length || group.issues.length).length;
  const latestIssue = allIssues
    .slice()
    .sort((a, b) => {
      const first = new Date(a.createdAt || 0).getTime() || 0;
      const second = new Date(b.createdAt || 0).getTime() || 0;
      return second - first;
    })[0];

  const managerPeople = activeGroup
    ? activeGroup.people.filter(person => {
        const role = normalizeSearchText(person.role);
        return role.includes('manager') || role.includes('support');
      })
    : [];

  const executivePeople = activeGroup
    ? activeGroup.people.filter(person => {
        const role = normalizeSearchText(person.role);
        return !role.includes('manager') && !role.includes('support');
      })
    : [];

  const handleBack = () => {
    if (activePerson) {
      setSelectedPerson(null);
      return;
    }

    if (activeGroup) {
      setSelectedGroupId(null);
    }
  };

  return (
    <OperationsShell navigation={navigation} active="Reports">
      {!activeGroup && !activePerson ? (
        <>
          <PageTitle
            title="Reports Center"
            subtitle="All operational reports and analytics."
          />

          <View style={styles.refreshRow}>
            <Text style={styles.refreshText}>
              {loading ? 'Loading latest issues...' : 'Live issues from all roles'}
            </Text>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.refreshBtn}
              onPress={loadData}
            >
              <Ionicons name="refresh-outline" size={18} color={COLORS.green || '#00A86B'} />
            </TouchableOpacity>
          </View>

          <View style={styles.categoryGrid}>
            {groups.map(group => (
              <TouchableOpacity
                key={group.id}
                activeOpacity={0.85}
                style={[
                  styles.reportCategoryCard,
                  {
                    borderColor: group.color + '26',
                    backgroundColor: group.bg,
                  },
                ]}
                onPress={() => {
                  setSelectedGroupId(group.id);
                  setSelectedPerson(null);
                }}
              >
                <View style={styles.categoryIconBox}>
                  <Ionicons name={group.icon} size={24} color={group.color} />
                </View>

                <Text style={styles.categoryTitle}>{group.shortTitle}</Text>
                <Text style={styles.categorySubTitle}>Reports</Text>

                <View
                  style={[
                    styles.countPill,
                    { backgroundColor: group.color + '14' },
                  ]}
                >
                  <Text style={[styles.countText, { color: group.color }]}>
                    {group.count}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.glanceCard}>
            <View style={styles.glanceLeft}>
              <Text style={styles.glanceTitle}>Reports at a Glance</Text>
              <Text style={styles.glanceDesc}>
                Sales, marketing, customer and telecaller issues are grouped automatically from context.
              </Text>
            </View>

            <View style={styles.glanceIconBox}>
              <Ionicons
                name="document-text-outline"
                size={42}
                color="#B9D8FF"
              />
            </View>
          </View>

          <View style={styles.quickStatsRow}>
            <View style={styles.quickStatCard}>
              <Text style={styles.quickStatValue}>{totalPeople}</Text>
              <Text style={styles.quickStatLabel}>Total People</Text>
            </View>

            <View style={styles.quickStatCard}>
              <Text style={styles.quickStatValue}>{totalDepartments}</Text>
              <Text style={styles.quickStatLabel}>Departments</Text>
            </View>

            <View style={styles.quickStatCard}>
              <Text style={styles.quickStatValue}>
                {latestIssue ? formatDateTime(latestIssue.createdAt).split(',')[0] : '-'}
              </Text>
              <Text style={styles.quickStatLabel}>Latest Issue</Text>
            </View>
          </View>
        </>
      ) : null}

      {activeGroup && !activePerson ? (
        <>
          <View style={styles.groupHeader}>
            <TouchableOpacity
              activeOpacity={0.75}
              style={styles.backBtn}
              onPress={handleBack}
            >
              <Ionicons name="arrow-back" size={20} color={COLORS.navy} />
            </TouchableOpacity>

            <View style={[styles.groupIcon, { backgroundColor: activeGroup.bg }]}>
              <Ionicons
                name={activeGroup.icon}
                size={24}
                color={activeGroup.color}
              />
            </View>

            <View style={styles.groupHeaderText}>
              <Text style={styles.groupTitle}>{activeGroup.title}</Text>
              <Text style={styles.groupSubtitle}>{activeGroup.subtitle}</Text>
            </View>
          </View>

          <View style={styles.roleCountRow}>
            <View style={[styles.roleCountBox, { backgroundColor: '#EAF4FF' }]}>
              <Text style={[styles.roleCountLabel, { color: '#1A79C6' }]}>
                {activeGroup.managerLabel || 'Manager'}
              </Text>
              <Text style={[styles.roleCountValue, { color: '#1A79C6' }]}>
                {managerPeople.length}
              </Text>
            </View>

            {activeGroup.executiveLabel ? (
              <View style={[styles.roleCountBox, { backgroundColor: '#E9F9F0' }]}>
                <Text style={[styles.roleCountLabel, { color: '#0BA16D' }]}>
                  {activeGroup.executiveLabel}
                </Text>
                <Text style={[styles.roleCountValue, { color: '#0BA16D' }]}>
                  {executivePeople.length}
                </Text>
              </View>
            ) : null}
          </View>

          {managerPeople.length ? (
            <Text style={styles.sectionTitle}>{activeGroup.managerLabel}</Text>
          ) : null}

          {managerPeople.map(person => (
            <PersonCard
              key={`${person.reportGroup}-${person.id}`}
              person={person}
              issue={latestIssueForPerson(person, allIssues)}
              group={activeGroup}
              onPress={() => setSelectedPerson(person)}
            />
          ))}

          {executivePeople.length ? (
            <Text style={styles.sectionTitle}>{activeGroup.executiveLabel}</Text>
          ) : null}

          {executivePeople.map(person => (
            <PersonCard
              key={`${person.reportGroup}-${person.id}`}
              person={person}
              issue={latestIssueForPerson(person, allIssues)}
              group={activeGroup}
              onPress={() => setSelectedPerson(person)}
            />
          ))}

          {!managerPeople.length && !executivePeople.length ? (
            <View style={styles.emptyCard}>
              <Ionicons name="folder-open-outline" size={30} color="#8A97B5" />
              <Text style={styles.emptyTitle}>No people found</Text>
              <Text style={styles.emptyText}>
                This department has no users or issues yet.
              </Text>
            </View>
          ) : null}
        </>
      ) : null}

      {activeGroup && activePerson ? (
        <>
          <View style={styles.detailTopHeader}>
            <TouchableOpacity
              activeOpacity={0.75}
              style={styles.backBtn}
              onPress={handleBack}
            >
              <Ionicons name="arrow-back" size={20} color={COLORS.navy} />
            </TouchableOpacity>

            <Text style={styles.detailScreenTitle}>
              {normalizeSearchText(activePerson.role).includes('manager')
                ? 'Manager Details'
                : normalizeSearchText(activePerson.role).includes('support')
                  ? 'Support Details'
                  : 'Executive Details'}
            </Text>
          </View>

          <View style={styles.profileCard}>
            <Image
              source={{ uri: activePerson.avatar || MALE_AVATAR }}
              style={styles.profileAvatar}
            />

            <View style={styles.profileInfo}>
              <View style={styles.nameRow}>
                <Text style={styles.profileName}>{activePerson.name}</Text>
                <Text style={[styles.rolePill, { color: activeGroup.color }]}>
                  {activePerson.role}
                </Text>
              </View>

              <Text style={styles.profileRole}>{activePerson.designation || activePerson.role}</Text>

              {activePerson.phone ? (
                <Text style={styles.profileContact}>
                  <Ionicons name="call-outline" size={12} /> {activePerson.phone}
                </Text>
              ) : null}

              {activePerson.email ? (
                <Text style={styles.profileContact}>
                  <Ionicons name="mail-outline" size={12} /> {activePerson.email}
                </Text>
              ) : null}
            </View>
          </View>

          <Text style={styles.sectionTitle}>Current Issue</Text>

          {activePersonIssues.length ? (
            activePersonIssues.map(issue => (
              <IssueDetailCard key={issue.id} issue={issue} />
            ))
          ) : (
            <View style={styles.emptyCard}>
              <Ionicons name="checkmark-done-outline" size={30} color="#00A86B" />
              <Text style={styles.emptyTitle}>No issue found</Text>
              <Text style={styles.emptyText}>
                This person has not raised any issue yet.
              </Text>
            </View>
          )}
        </>
      ) : null}
    </OperationsShell>
  );
}

function PersonCard({ person, issue, group, onPress }) {
  const statusMeta = getStatusMeta(issue?.status || 'Open');

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={styles.personCard}
      onPress={onPress}
    >
      <Image source={{ uri: person.avatar || MALE_AVATAR }} style={styles.personAvatar} />

      <View style={styles.personInfo}>
        <View style={styles.nameRow}>
          <Text style={styles.personName}>{person.name}</Text>
          <Text style={[styles.smallRolePill, { color: group.color }]}>
            {person.role}
          </Text>
        </View>

        <Text style={styles.personRole}>{person.designation || person.role}</Text>

        <Text style={[styles.issueLine, { color: statusMeta.color }]}>
          {issue ? 'Issue' : 'No Issue'}
        </Text>
      </View>

      <View style={styles.cardRight}>
        {issue ? (
          <Text style={styles.dateText}>{formatDateTime(issue.createdAt)}</Text>
        ) : null}

        <Ionicons name="chevron-forward" size={22} color="#8A97B5" />
      </View>
    </TouchableOpacity>
  );
}

function IssueDetailCard({ issue }) {
  const statusMeta = getStatusMeta(issue.status);

  return (
    <View style={styles.issueCard}>
      <View style={styles.issueTopRow}>
        <View style={[styles.issueIcon, { backgroundColor: statusMeta.bg }]}>
          <Ionicons name={statusMeta.icon} size={20} color={statusMeta.color} />
        </View>

        <View style={styles.issueTitleBox}>
          <Text style={styles.issueTitle}>{issue.title}</Text>
          <Text style={styles.issueMeta}>
            Reported: {formatDateTime(issue.createdAt)}
          </Text>
        </View>

        <View style={[styles.statusBadge, { backgroundColor: statusMeta.bg }]}>
          <Text style={[styles.statusText, { color: statusMeta.color }]}>
            {statusMeta.label}
          </Text>
        </View>
      </View>

      <Text style={styles.issueDesc}>{issue.description || issue.message}</Text>

      <View style={styles.issueInfoRow}>
        <Text style={styles.issueInfo}>Category: {issue.category}</Text>
        <Text style={styles.issueInfo}>Priority: {issue.priority}</Text>
      </View>

      <View style={styles.issueInfoRow}>
        <Text style={styles.issueInfo}>Send To: {issue.sendTo || issue.sentTo}</Text>
        <Text style={styles.issueInfo}>Role: {issue.employeeRole || issue.senderRole}</Text>
      </View>

      {issue.response ? (
        <View style={styles.responseBox}>
          <Text style={styles.responseLabel}>Response</Text>
          <Text style={styles.responseText}>{issue.response}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  refreshRow: {
    marginTop: 6,
    marginHorizontal: 18,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  refreshText: {
    color: '#66728A',
    fontWeight: '700',
    fontSize: 12,
  },

  refreshBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EAF8F0',
  },

  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 14,
    justifyContent: 'space-between',
  },

  reportCategoryCard: {
    width: '48%',
    borderWidth: 1,
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 14,
    ...SHADOW,
  },

  categoryIconBox: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  categoryTitle: {
    color: COLORS.navy,
    fontWeight: '900',
    fontSize: 13,
  },

  categorySubTitle: {
    color: COLORS.navy,
    fontWeight: '900',
    fontSize: 12,
    marginTop: 2,
  },

  countPill: {
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 5,
    marginTop: 8,
  },

  countText: {
    fontSize: 11,
    fontWeight: '900',
  },

  glanceCard: {
    marginHorizontal: 18,
    marginTop: 12,
    borderRadius: 18,
    padding: 18,
    backgroundColor: '#EAF4FF',
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOW,
  },

  glanceLeft: {
    flex: 1,
  },

  glanceTitle: {
    color: COLORS.navy,
    fontSize: 17,
    fontWeight: '900',
  },

  glanceDesc: {
    color: '#66728A',
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 18,
    marginTop: 8,
  },

  glanceIconBox: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: '#F6FBFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  quickStatsRow: {
    flexDirection: 'row',
    paddingHorizontal: 18,
    marginTop: 18,
    justifyContent: 'space-between',
  },

  quickStatCard: {
    width: '31%',
    minHeight: 64,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW,
  },

  quickStatValue: {
    color: COLORS.navy,
    fontSize: 16,
    fontWeight: '900',
  },

  quickStatLabel: {
    color: '#8A97B5',
    fontSize: 10,
    fontWeight: '800',
    marginTop: 6,
    textAlign: 'center',
  },

  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginTop: 8,
    marginBottom: 14,
  },

  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F3F7FB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  groupIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  groupHeaderText: {
    flex: 1,
  },

  groupTitle: {
    color: COLORS.navy,
    fontSize: 20,
    fontWeight: '900',
  },

  groupSubtitle: {
    color: '#66728A',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },

  roleCountRow: {
    flexDirection: 'row',
    paddingHorizontal: 18,
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  roleCountBox: {
    width: '48%',
    height: 42,
    borderRadius: 13,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  roleCountLabel: {
    fontWeight: '900',
    fontSize: 13,
  },

  roleCountValue: {
    fontWeight: '900',
    fontSize: 14,
  },

  sectionTitle: {
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '900',
    marginHorizontal: 18,
    marginBottom: 8,
    marginTop: 4,
  },

  personCard: {
    marginHorizontal: 18,
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOW,
  },

  personAvatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    marginRight: 12,
  },

  personInfo: {
    flex: 1,
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },

  personName: {
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '900',
    marginRight: 6,
  },

  smallRolePill: {
    backgroundColor: '#FFF3E8',
    borderRadius: 999,
    paddingHorizontal: 7,
    paddingVertical: 3,
    fontSize: 9,
    fontWeight: '900',
    overflow: 'hidden',
  },

  personRole: {
    color: '#66728A',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },

  issueLine: {
    fontSize: 11,
    fontWeight: '900',
    marginTop: 7,
  },

  cardRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },

  dateText: {
    color: '#8A97B5',
    fontSize: 10,
    fontWeight: '800',
    marginBottom: 8,
  },

  detailTopHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginTop: 8,
    marginBottom: 14,
  },

  detailScreenTitle: {
    color: COLORS.navy,
    fontSize: 20,
    fontWeight: '900',
  },

  profileCard: {
    marginHorizontal: 18,
    marginBottom: 18,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOW,
  },

  profileAvatar: {
    width: 78,
    height: 78,
    borderRadius: 39,
    marginRight: 14,
  },

  profileInfo: {
    flex: 1,
  },

  profileName: {
    color: COLORS.navy,
    fontSize: 17,
    fontWeight: '900',
    marginRight: 8,
  },

  rolePill: {
    backgroundColor: '#FFF3E8',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    fontSize: 9,
    fontWeight: '900',
    overflow: 'hidden',
  },

  profileRole: {
    color: '#66728A',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 6,
  },

  profileContact: {
    color: '#73809A',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 5,
  },

  issueCard: {
    marginHorizontal: 18,
    marginBottom: 14,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    padding: 16,
    ...SHADOW,
  },

  issueTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  issueIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  issueTitleBox: {
    flex: 1,
  },

  issueTitle: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '900',
    lineHeight: 18,
  },

  issueMeta: {
    color: '#8A97B5',
    fontSize: 10.5,
    fontWeight: '800',
    marginTop: 4,
  },

  statusBadge: {
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },

  statusText: {
    fontSize: 10,
    fontWeight: '900',
  },

  issueDesc: {
    color: '#5D6B88',
    fontSize: 12.5,
    fontWeight: '700',
    lineHeight: 20,
    marginTop: 16,
  },

  issueInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  issueInfo: {
    color: '#73809A',
    fontSize: 11,
    fontWeight: '800',
    flex: 1,
  },

  responseBox: {
    marginTop: 14,
    borderRadius: 14,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E5EAF2',
    padding: 12,
  },

  responseLabel: {
    color: COLORS.navy,
    fontSize: 12,
    fontWeight: '900',
  },

  responseText: {
    color: '#5D6B88',
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 18,
    marginTop: 5,
  },

  emptyCard: {
    marginHorizontal: 18,
    marginTop: 10,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    padding: 24,
    alignItems: 'center',
    ...SHADOW,
  },

  emptyTitle: {
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '900',
    marginTop: 10,
  },

  emptyText: {
    color: '#66728A',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 6,
  },
});