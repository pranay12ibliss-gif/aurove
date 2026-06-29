






// // import React from 'react';
// // import { NavigationContainer } from '@react-navigation/native';
// // import { createNativeStackNavigator } from '@react-navigation/native-stack';

// // import { AppProvider } from './context/AppContext';

// // import SplashScreen from './screens/SplashScreen';
// // import LoginScreen from './screens/LoginScreen';

// // import CustomerHomeScreen from './screens/customer/CustomerHomeScreen.js';

// // import ExploreVenturesScreen, {
// //   VentureDetailsScreen,
// // } from './screens/customer/ExploreVenturesScreen';

// // import LayoutSelectScreen, {
// //   PlotDetailsScreen,
// // } from './screens/customer/LayoutPlanFlowScreens';

// // import ViewUnitsScreen from './screens/customer/ViewUnitsScreen';

// // import BookSiteVisitScreen from './screens/customer/BookSiteVisitScreen';

// // import ReservePaymentSummaryScreen, {
// //   PaymentSuccessScreen,
// // } from './screens/customer/ReservePaymentSummaryScreen';

// // import MyBookingsScreen from './screens/customer/MyBookingsScreen';
// // import { BookingDetailsScreen } from './screens/customer/MyBookingsScreen';

// // import WishlistScreen from './screens/customer/WishlistScreen';
// // import { WishlistDetailsScreen } from './screens/customer/WishlistScreen';

// // import CustomerProfileScreen from './screens/customer/CustomerProfileScreen';
// // import { PersonalDetailsScreen } from './screens/customer/CustomerProfileScreen';

// // import BookingDocumentsScreen from './screens/customer/BookingDocumentsScreen';
// // import { BookingDocumentViewScreen } from './screens/customer/BookingDocumentsScreen';

// // import { SaveDocumentsScreen } from './screens/customer/SavedDocumentsScreen';

// // import CustomerNotificationScreen from './screens/customer/CustomerNotificationScreen';
// // import { CustomerNotificationDetailScreen } from './screens/customer/CustomerNotificationScreen';

// // import SupportScreen from './screens/customer/SupportScreen';
// // import { CustomerAIAssistantScreen } from './screens/customer/SupportScreen';
// // import { CustomerLiveChatScreen } from './screens/customer/SupportScreen';
// // import { CustomerCallSupportScreen } from './screens/customer/SupportScreen';
// // import { CustomerEmailSupportScreen } from './screens/customer/SupportScreen';
// // import { CustomerRaiseTicketScreen } from './screens/customer/SupportScreen';
// // import { CustomerFAQDetailScreen } from './screens/customer/SupportScreen';

// // // Employee
// // import EmployeeDashboardScreen from './screens/SalesExecutive/EmployeeDashboardScreen';
// // import InventoryScreen from './screens/SalesExecutive/InventoryScreen';
// // import BookingActivityScreen from './screens/SalesExecutive/BookingActivityScreen';
// // import SiteVisitsScreen from './screens/SalesExecutive/SiteVisitsScreen';
// // import EmployeeProfileScreen from './screens/SalesExecutive/EmployeeProfileScreen';

// // // Sales Manager
// // import SMDashboardScreen from './screens/Sales Manager/Smdashboardscreen';
// // import SMLeadsScreen from './screens/Sales Manager/Smleadsscreen';
// // import SMCRMScreen from './screens/Sales Manager/Smcrmscreen';
// // import SMReportsScreen from './screens/Sales Manager/Smreportsscreen';
// // import SMProfileScreen from './screens/Sales Manager/Smprofilescreen';

// //  import MEDashboardScreen from './screens/MarketingExecutive/MEDashboardScreen';
// // import MEAssignedTasksScreen from './screens/MarketingExecutive/MEAssignedTasksScreen';
// // import METaskDetailsScreen from './screens/MarketingExecutive/METaskDetailsScreen';
// // import MESubmitCompletedWorkScreen from './screens/MarketingExecutive/MESubmitCompletedWorkScreen';
// // import MESubmissionHistoryScreen from './screens/MarketingExecutive/MESubmissionHistoryScreen';
// // import MELeaveStatusScreen from './screens/MarketingExecutive/MELeaveStatusScreen';
// // import MEIssueStatusScreen from './screens/MarketingExecutive/MEIssueStatusScreen';
// // import MEProfileScreen from './screens/MarketingExecutive/MEProfileScreen';

// // // HR Administration
// // import HRDashboardScreen from './screens/HRAdministration/HRDashboardScreen';
// // import HREmployeesScreen from './screens/HRAdministration/HREmployeesScreen';
// // import HRAddEmployeeScreen from './screens/HRAdministration/HRAddEmployeeScreen';
// // import HREmployeeDetailsScreen from './screens/HRAdministration/HREmployeeDetailsScreen';
// // import HRAttendanceScreen from './screens/HRAdministration/HRAttendanceScreen';
// // import HRAttendanceDetailsScreen from './screens/HRAdministration/HRAttendanceDetailsScreen';
// // import HRLeaveRequestsScreen from './screens/HRAdministration/HRLeaveRequestsScreen';
// // import HRLeaveDetailsScreen from './screens/HRAdministration/HRLeaveDetailsScreen';
// // import HRRecruitmentScreen from './screens/HRAdministration/HRRecruitmentScreen';
// // import HRJobOpeningsScreen from './screens/HRAdministration/HRJobOpeningsScreen';
// // import HRApplicantsScreen from './screens/HRAdministration/HRApplicantsScreen';
// // import HRApplicantDetailsScreen from './screens/HRAdministration/HRApplicantDetailsScreen';
// // import HRPoliciesScreen from './screens/HRAdministration/HRPoliciesScreen';
// // import HRPolicyDetailsScreen from './screens/HRAdministration/HRPolicyDetailsScreen';
// // import HRPayrollCoordinationScreen from './screens/HRAdministration/HRPayrollCoordinationScreen';
// // import HRProfileScreen from './screens/HRAdministration/HRProfileScreen';

// // // ===========Telle Caller======================
// // import TellecallerDashboardScreen from './screens/tellercaller/TellecallerDashboardScreen';
// // import TellecallerInteractionsScreen from './screens/tellercaller/TellecallerInteractionsScreen';
// // import TellecallerFollowUpsScreen from './screens/tellercaller/TellecallerFollowUpsScreen';
// // import TellecallerLeadsScreen from './screens/tellercaller/TellecallerLeadsScreen';
// // import TellecallerProfileScreen from './screens/tellercaller/TellecallerProfileScreen';

// // //==================Department Manager===========================
// // import DepartmentManagerDashboardScreen from './screens/DepartmentManager/DepartmentManagerDashboardScreen';
// // import DepartmentReportsScreen from './screens/DepartmentManager/DepartmentReportsScreen';
// // import { DepartmentReportDetailsScreen } from './screens/DepartmentManager/DepartmentReportsScreen';
// // import DepartmentTeamKPIsScreen from './screens/DepartmentManager/DepartmentTeamKPIsScreen';
// // import { DepartmentPerformanceScreen } from './screens/DepartmentManager/DepartmentTeamKPIsScreen';
// // import DepartmentTeamMembersScreen from './screens/DepartmentManager/DepartmentTeamMembersScreen';
// // import { DepartmentTeamMemberDetailsScreen } from './screens/DepartmentManager/DepartmentTeamMembersScreen';
// // import DepartmentReviewQueueScreen from './screens/DepartmentManager/DepartmentReviewQueueScreen';
// // import DepartmentCoordinationScreen from './screens/DepartmentManager/DepartmentCoordinationScreen';
// // import { DepartmentCoordinationDetailsScreen } from './screens/DepartmentManager/DepartmentCoordinationScreen';
// // import DepartmentProfileScreen from './screens/DepartmentManager/DepartmentProfile';


// // // Telecaller Manager
// // import TelecallerManagerDashboardScreen from './screens/telecallermanager/TelecallerManagerDashboardScreen';
// // import ManageTelecallingScreen from './screens/telecallermanager/ManageTelecallingScreen';
// // import LeadAnalyticsScreen from './screens/telecallermanager/LeadAnalyticsScreen';
// // import BookingCoordinationReportsScreen from './screens/telecallermanager/BookingCoordinationReportsScreen';
// // import TelecallerTeamDataScreen from './screens/telecallermanager/TelecallerTeamDataScreen';
// // import AddTelecallerEmployeeScreen from './screens/telecallermanager/AddTelecallerEmployeeScreen';
// // import TelecallerManagerProfileScreen from './screens/telecallermanager/TelecallerManagerProfileScreen';

// // import MarketingManagerDashboardScreen from './screens/manager/MarketingManagerDashboardScreen.js';
// // import MarketingManagerProfileScreen from './screens/manager/MarketingManagerProfileScreen';
// // import MMAddExecutiveScreen from './screens/manager/MMAddExecutiveScreen';
// // import MMExecutiveListScreen from './screens/manager/MMExecutiveListScreen';
// // import MMAssignPDFWorkScreen from './screens/manager/MMAssignPDFWorkScreen';
// // import MMSubmittedWorkReviewScreen from './screens/manager/MMSubmittedWorkReviewScreen';
// // import MMExecutivePerformanceScreen from './screens/manager/MMExecutivePerformanceScreen';
// // import MMLeaveRequestsScreen from './screens/manager/MMLeaveRequestsScreen';
// // import MMExecutiveIssuesScreen from './screens/manager/MMExecutiveIssuesScreen';
// // import MMMonthlyReportToAdminScreen from './screens/manager/MMMonthlyReportToAdminScreen';
// // import MarketingManagerPersonalDetailsScreen from './screens/manager/MarketingManagerPersonalDetailsScreen';
// // import MarketingManagerAccountSettingsScreen from './screens/manager/MarketingManagerAccountSettingsScreen';
// // import MarketingManagerNotificationsScreen from './screens/manager/MarketingManagerNotificationsScreen';
// // import MarketingManagerSupportScreen from './screens/manager/MarketingManagerSupportScreen';

// // // Accounts & Finance
// // import FinanceDashboardScreen from './screens/accountingfinance/FinanceDashboardScreen';
// // import CustomerPaymentsScreen from './screens/accountingfinance/CustomerPaymentsScreen';
// // import PaymentDetailsScreen from './screens/accountingfinance/PaymentDetailsScreen';
// // import CollectionsLedgerScreen from './screens/accountingfinance/CollectionsLedgerScreen';
// // import VendorPaymentsScreen from './screens/accountingfinance/VendorPaymentsScreen';
// // import VendorPaymentDetailsScreen from './screens/accountingfinance/VendorPaymentDetailsScreen';
// // import BudgetManagementScreen from './screens/accountingfinance/BudgetManagementScreen';
// // import FinancialReportsScreen from './screens/accountingfinance/FinancialReportsScreen';
// // import EmployeePayrollDetailsScreen from './screens/accountingfinance/EmployeePayrollDetailsScreen';
// // import PayrollProcessingScreen from './screens/accountingfinance/PayrollProcessingScreen';
// // import FinanceProfileScreen from './screens/accountingfinance/FinanceProfileScreen';

// // // Operations Head
// // import OperationsDashboardScreen from './screens/operations/OperationsDashboardScreen';
// // import OperationsSalesScreen from './screens/operations/OperationsSalesScreen';
// // import OperationsCRMScreen from './screens/operations/OperationsCRMScreen';
// // import OperationsMarketingScreen from './screens/operations/OperationsMarketingScreen';
// // import OperationsHRMSScreen from './screens/operations/OperationsHRMSScreen';
// // import OperationsFinanceMonitorScreen from './screens/operations/OperationsFinanceMonitorScreen';
// // import OperationsPerformanceScreen from './screens/operations/OperationsPerformanceScreen';
// // import OperationsReportsCenterScreen from './screens/operations/OperationsReportsCenterScreen';
// // import OperationsApprovalsScreen from './screens/operations/OperationsApprovalsScreen';
// // import OperationsCoordinationHubScreen from './screens/operations/OperationsCoordinationHubScreen';
// // import OperationsProfileScreen from './screens/operations/OperationsProfileScreen';
// // import OperationsActivityDetailsScreen from './screens/operations/OperationsActivityDetailsScreen';
// // import OperationsTeamDetailsScreen from './screens/operations/OperationsTeamDetailsScreen';
// // import OperationsLeadActivityDetailsScreen from './screens/operations/OperationsLeadActivityDetailsScreen';
// // import OperationsCFDetailsScreen from './screens/operations/OperationsCFDetailsScreen';
// // import OperationsCRReportDetailsScreen from './screens/operations/OperationsCRReportDetailsScreen';
// // import OperationsCampaignDetailsScreen from './screens/operations/OperationsCampaignDetailsScreen';
// // import OperationsMktgActivityDetailsScreen from './screens/operations/OperationsMktgActivityDetailsScreen';
// // import OperationsAllSalesTeamsScreen from './screens/operations/OperationsAllSalesTeamsScreen';
// // import OperationsAllLeadActivitiesScreen from './screens/operations/OperationsAllLeadActivitiesScreen';
// // import OperationsHRReportDetailsScreen from './screens/operations/OperationsHRReportDetailsScreen';
// // import OperationsVentureScreen from './screens/operations/OperationsVentureScreen';
// // import OperationManageEmployeeScreen from './screens/operations/OperationManageEmployeeScreen';
// // import OperationAllBookingScreen from './screens/operations/OperationAllBookingScreen';
// // import OperationSiteVisitRequestsScreen from './screens/operations/OperationSiteVisitRequestsScreen';

// // const Stack = createNativeStackNavigator();

// // export default function App() {
// //   return (
// //     <AppProvider>
// //       <NavigationContainer>
// //         <Stack.Navigator
// //           initialRouteName="Splash"
// //           screenOptions={{
// //             headerShown: false,
// //             animation: 'slide_from_right',
// //             contentStyle: {
// //               backgroundColor: '#FFFFFF',
// //             },
// //           }}
// //         >
// //           <Stack.Screen name="Splash" component={SplashScreen} />
// //           <Stack.Screen name="Login" component={LoginScreen} />

// //           {/* Customer Flow */}
// //           <Stack.Screen
// //   name="CustomerHome"
// //   component={CustomerHomeScreen}
// //   options={{ headerShown: false }}
// // />
// //          <Stack.Screen name="ExploreVentures" component={ExploreVenturesScreen} />
// //          <Stack.Screen name="VentureDetails" component={VentureDetailsScreen} />
// //          <Stack.Screen name="LayoutSelect" component={LayoutSelectScreen} />
// //          <Stack.Screen name="ViewUnits" component={ViewUnitsScreen} />
// //          <Stack.Screen name="ViewDetails" component={PlotDetailsScreen} />
// //           <Stack.Screen name="PlotDetails" component={PlotDetailsScreen} />
// //           <Stack.Screen name="BookSiteVisit" component={BookSiteVisitScreen} />
// //           <Stack.Screen name="ReservePaymentSummary" component={ReservePaymentSummaryScreen} />
// //           <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} />
// //           <Stack.Screen name="MyBookings" component={MyBookingsScreen} />
// //           <Stack.Screen name="BookingDetails" component={BookingDetailsScreen} />
// //           <Stack.Screen name="Wishlist" component={WishlistScreen} />
// //           <Stack.Screen name="WishlistDetails" component={WishlistDetailsScreen} />
// //           <Stack.Screen name="CustomerProfile" component={CustomerProfileScreen} />
// //           <Stack.Screen name="PersonalDetailsScreen" component={PersonalDetailsScreen} />
// //           <Stack.Screen name="BookingDocumentsScreen" component={BookingDocumentsScreen} />
// //           <Stack.Screen name="BookingDocumentViewScreen" component={BookingDocumentViewScreen} />
// //           <Stack.Screen name="SaveDocumentsScreen" component={SaveDocumentsScreen} />
// //           <Stack.Screen name="CustomerNotificationScreen" component={CustomerNotificationScreen} />
// //           <Stack.Screen name="CustomerNotificationDetailScreen" component={CustomerNotificationDetailScreen} />
// //           <Stack.Screen name="SupportScreen" component={SupportScreen} />
// //           <Stack.Screen name="CustomerSupportScreen" component={SupportScreen} />
// //           <Stack.Screen name="CustomerAIAssistantScreen" component={CustomerAIAssistantScreen} />
// //           <Stack.Screen name="CustomerLiveChatScreen" component={CustomerLiveChatScreen} />
// //           <Stack.Screen name="CustomerCallSupportScreen" component={CustomerCallSupportScreen} />
// //           <Stack.Screen name="CustomerEmailSupportScreen" component={CustomerEmailSupportScreen} />
// //           <Stack.Screen name="CustomerRaiseTicketScreen" component={CustomerRaiseTicketScreen} />
// //           <Stack.Screen name="CustomerFAQDetailScreen" component={CustomerFAQDetailScreen} />

// //           {/* Employee Flow */}
// //           <Stack.Screen name="EmployeeDashboard" component={EmployeeDashboardScreen} />
// //           <Stack.Screen name="Inventory" component={InventoryScreen} />
// //           <Stack.Screen name="BookingActivity" component={BookingActivityScreen} />
// //           <Stack.Screen name="SiteVisits" component={SiteVisitsScreen} />
// //           <Stack.Screen name="EmployeeProfile" component={EmployeeProfileScreen} />

// //           {/* Sales Manager Flow */}
// //           <Stack.Screen name="SMDashboard" component={SMDashboardScreen} />
// //           <Stack.Screen name="SMLeads" component={SMLeadsScreen} />
// //           <Stack.Screen name="SMCRM" component={SMCRMScreen} />
// //           <Stack.Screen name="SMReports" component={SMReportsScreen} />
// //           <Stack.Screen name="SMProfile" component={SMProfileScreen} />
          
// //         {/* Marketing Executive New Workflow */}
// //           <Stack.Screen name="MEDashboard" component={MEDashboardScreen} />
// //           <Stack.Screen name="MEAssignedTasks" component={MEAssignedTasksScreen} />
// //           <Stack.Screen name="METaskDetails" component={METaskDetailsScreen} />
// //           <Stack.Screen name="MESubmitCompletedWork" component={MESubmitCompletedWorkScreen} />
// //           <Stack.Screen name="MESubmissionHistory" component={MESubmissionHistoryScreen} />
// //           <Stack.Screen name="MELeaveStatus" component={MELeaveStatusScreen} />
// //           <Stack.Screen name="MEIssueStatus" component={MEIssueStatusScreen} />
// //           <Stack.Screen name="MEProfile" component={MEProfileScreen} /> 
          
// //           {/* HR Flow */}
// //           <Stack.Screen name="HRDashboard" component={HRDashboardScreen} />
// //                     <Stack.Screen name="HREmployees" component={HREmployeesScreen} />
// //                     <Stack.Screen name="HRAddEmployee" component={HRAddEmployeeScreen} />
// //                     <Stack.Screen name="HREmployeeDetails" component={HREmployeeDetailsScreen} />
// //                     <Stack.Screen name="HRAttendance" component={HRAttendanceScreen} />
// //                     <Stack.Screen name="HRAttendanceDetails" component={HRAttendanceDetailsScreen} />
// //                     <Stack.Screen name="HRLeaveRequests" component={HRLeaveRequestsScreen} />
// //                     <Stack.Screen name="HRLeaveDetails" component={HRLeaveDetailsScreen} />
// //                     <Stack.Screen name="HRRecruitment" component={HRRecruitmentScreen} />
// //                     <Stack.Screen name="HRJobOpenings" component={HRJobOpeningsScreen} />
// //                     <Stack.Screen name="HRApplicants" component={HRApplicantsScreen} />
// //                     <Stack.Screen name="HRApplicantDetails" component={HRApplicantDetailsScreen} />
// //                     <Stack.Screen name="HRPolicies" component={HRPoliciesScreen} />
// //                     <Stack.Screen name="HRPolicyDetails" component={HRPolicyDetailsScreen} />
// //                     <Stack.Screen name="HRPayrollCoordination" component={HRPayrollCoordinationScreen} />
// //                     <Stack.Screen name="HRProfile" component={HRProfileScreen} />


// //           {/* Telle Caller */}
// //           <Stack.Screen name="TellecallerDashboard" component={TellecallerDashboardScreen} />
// //           <Stack.Screen name="TellecallerInteractions" component={TellecallerInteractionsScreen} />
// //           <Stack.Screen name="TellecallerFollowUps" component={TellecallerFollowUpsScreen} />
// //           <Stack.Screen name="TellecallerLeads" component={TellecallerLeadsScreen} />
// //           <Stack.Screen name="TellecallerProfile" component={TellecallerProfileScreen} />

// //           {/* department manager */}
// //           <Stack.Screen name="DepartmentManagerDashboard" component={DepartmentManagerDashboardScreen} />
// //           <Stack.Screen name="DepartmentReports" component={DepartmentReportsScreen} />
// //           <Stack.Screen name="DepartmentReportDetails" component={DepartmentReportDetailsScreen} />
// //           <Stack.Screen name="DepartmentTeamKPIs" component={DepartmentTeamKPIsScreen} />
// //           <Stack.Screen name="DepartmentPerformance" component={DepartmentPerformanceScreen} />
// //           <Stack.Screen name="DepartmentTeamMembers" component={DepartmentTeamMembersScreen} />
// //           <Stack.Screen name="DepartmentTeamMemberDetails" component={DepartmentTeamMemberDetailsScreen} />
// //           <Stack.Screen name="DepartmentReviewQueue" component={DepartmentReviewQueueScreen} />
// //           <Stack.Screen name="DepartmentCoordination" component={DepartmentCoordinationScreen} />
// //           <Stack.Screen name="DepartmentCoordinationDetails" component={DepartmentCoordinationDetailsScreen} />
// //           <Stack.Screen name="DepartmentManagerProfile" component={DepartmentProfileScreen} />

// //             {/* Telecaller Manager Flow */}
// //           <Stack.Screen name="TelecallerManagerDashboard" component={TelecallerManagerDashboardScreen} />
// //           <Stack.Screen name="ManageTelecalling" component={ManageTelecallingScreen} />
// //           <Stack.Screen name="LeadAnalytics" component={LeadAnalyticsScreen} />
// //           <Stack.Screen name="BookingCoordinationReports" component={BookingCoordinationReportsScreen} />
// //           <Stack.Screen name="TelecallerTeamData" component={TelecallerTeamDataScreen} />
// //           <Stack.Screen name="AddTelecallerEmployee" component={AddTelecallerEmployeeScreen} />
// //           <Stack.Screen name="TelecallerManagerProfile" component={TelecallerManagerProfileScreen} />
  
// //           {/* Marketing Manager New Workflow */}
// //           <Stack.Screen name="MarketingManagerDashboard" component={MarketingManagerDashboardScreen} />
// //         <Stack.Screen name="MMAddExecutive" component={MMAddExecutiveScreen} />
// //         <Stack.Screen name="MMExecutiveList" component={MMExecutiveListScreen} />
// //         <Stack.Screen name="MMAssignPDFWork" component={MMAssignPDFWorkScreen} />
// //         <Stack.Screen name="MMSubmittedWorkReview" component={MMSubmittedWorkReviewScreen} />
// //         <Stack.Screen name="MMExecutivePerformance" component={MMExecutivePerformanceScreen} />
// //         <Stack.Screen name="MMLeaveRequests" component={MMLeaveRequestsScreen} />
// //         <Stack.Screen name="MMExecutiveIssues" component={MMExecutiveIssuesScreen} />
// //         <Stack.Screen name="MMMonthlyReportToAdmin" component={MMMonthlyReportToAdminScreen} />
// //         <Stack.Screen name="MarketingManagerProfile" component={MarketingManagerProfileScreen} />
// //         <Stack.Screen
// //           name="MarketingManagerPersonalDetails"
// //           component={MarketingManagerPersonalDetailsScreen}
// //         />
// // <Stack.Screen
// //   name="MarketingManagerAccountSettings"
// //   component={MarketingManagerAccountSettingsScreen}
// // />
// // <Stack.Screen
// //   name="MarketingManagerNotifications"
// //   component={MarketingManagerNotificationsScreen}
// // />
// // <Stack.Screen
// //   name="MarketingManagerSupport"
// //   component={MarketingManagerSupportScreen}
// // />


// //   {/* Accounts & Finance Flow */}
// //           <Stack.Screen name="FinanceDashboard" component={FinanceDashboardScreen} />
// //           <Stack.Screen name="CustomerPayments" component={CustomerPaymentsScreen} />
// //           <Stack.Screen name="PaymentDetails" component={PaymentDetailsScreen} />
// //           <Stack.Screen name="CollectionsLedger" component={CollectionsLedgerScreen} />
// //           <Stack.Screen name="VendorPayments" component={VendorPaymentsScreen} />
// //           <Stack.Screen name="VendorPaymentDetails" component={VendorPaymentDetailsScreen} />
// //           <Stack.Screen name="BudgetManagement" component={BudgetManagementScreen} />
// //           <Stack.Screen name="FinancialReports" component={FinancialReportsScreen} />
// //           <Stack.Screen name="EmployeePayrollDetails" component={EmployeePayrollDetailsScreen} />
// //           <Stack.Screen name="PayrollProcessing" component={PayrollProcessingScreen} />
// //           <Stack.Screen name="FinanceProfile" component={FinanceProfileScreen} />

// //           {/* Operations Head Flow */}
// //           <Stack.Screen name="OperationsDashboard" component={OperationsDashboardScreen} />
// //           <Stack.Screen name="OperationsSales" component={OperationsSalesScreen} />
// //           <Stack.Screen name="OperationsCRM" component={OperationsCRMScreen} />
// //           <Stack.Screen name="OperationsMarketing" component={OperationsMarketingScreen} />
// //           <Stack.Screen name="OperationsHRMS" component={OperationsHRMSScreen} />
// //           <Stack.Screen name="OperationsFinanceMonitor" component={OperationsFinanceMonitorScreen} />
// //           <Stack.Screen name="OperationsPerformance" component={OperationsPerformanceScreen} />
// //           <Stack.Screen name="OperationsReportsCenter" component={OperationsReportsCenterScreen} />
// //           <Stack.Screen name="OperationsApprovals" component={OperationsApprovalsScreen} />
// //           <Stack.Screen name="OperationsCoordinationHub" component={OperationsCoordinationHubScreen} />
// //           <Stack.Screen name="OperationsActivityDetails" component={OperationsActivityDetailsScreen} />
// //           <Stack.Screen name="OperationsTeamDetails" component={OperationsTeamDetailsScreen} />
// //           <Stack.Screen name="OperationsLeadActivityDetails" component={OperationsLeadActivityDetailsScreen} />
// //           <Stack.Screen name="OperationsCFDetails" component={OperationsCFDetailsScreen} />
// //           <Stack.Screen name="OperationsCRReportDetails" component={OperationsCRReportDetailsScreen} />
// //           <Stack.Screen name="OperationsCampaignDetails" component={OperationsCampaignDetailsScreen} />
// //           <Stack.Screen name="OperationsMktgActivityDetails" component={OperationsMktgActivityDetailsScreen} />
// //           <Stack.Screen name="OperationsAllSalesTeams" component={OperationsAllSalesTeamsScreen} />
// //           <Stack.Screen name="OperationsAllLeadActivities" component={OperationsAllLeadActivitiesScreen} />
// //           <Stack.Screen name="OperationsHRReportDetails" component={OperationsHRReportDetailsScreen} />
// //           <Stack.Screen name="OperationsProfile" component={OperationsProfileScreen} />
// //           <Stack.Screen name="OperationsVenture" component={OperationsVentureScreen} />
// //           <Stack.Screen name="OperationManageEmployee" component={OperationManageEmployeeScreen} />
// //           <Stack.Screen name="OperationsEmployees" component={OperationManageEmployeeScreen} />
// //           <Stack.Screen name="OperationsEmployeeManagement" component={OperationManageEmployeeScreen} />
// //           <Stack.Screen name="OperationAllBooking" component={OperationAllBookingScreen} />
// //           <Stack.Screen name="OperationsBookings" component={OperationAllBookingScreen} />
// //           <Stack.Screen name="OperationsBookingManagement" component={OperationAllBookingScreen} />

// //           <Stack.Screen name="OperationSiteVisitRequests" component={OperationSiteVisitRequestsScreen} />
// //           <Stack.Screen name="OperationsVisits" component={OperationSiteVisitRequestsScreen} />
// //           <Stack.Screen name="OperationsSiteVisits" component={OperationSiteVisitRequestsScreen} />
// //           <Stack.Screen name="SiteVisitRequests" component={OperationSiteVisitRequestsScreen} />

//           {/* Admin route aliases: Admin = Operations Head module */}
//           <Stack.Screen name="AdminDashboard" component={OperationsDashboardScreen} />
//           <Stack.Screen name="Admin" component={OperationsDashboardScreen} />
//           <Stack.Screen name="VentureManagement" component={OperationsVentureScreen} />
//           <Stack.Screen name="ManageLayouts" component={OperationsVentureScreen} />
//           <Stack.Screen name="ManageEmployees" component={OperationManageEmployeeScreen} />
//           <Stack.Screen name="AllBookings" component={OperationAllBookingScreen} />
//           <Stack.Screen name="PaymentVerification" component={OperationsFinanceMonitorScreen} />
//           <Stack.Screen name="AdminProfile" component={OperationsProfileScreen} />
//           <Stack.Screen name="OperationsIssues" component={OperationsApprovalsScreen} />
//           <Stack.Screen name="OperationIssues" component={OperationsApprovalsScreen} />
// //         </Stack.Navigator>
// //       </NavigationContainer>
// //     </AppProvider>
// //   );
// // }















































// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import { AppProvider } from './context/AppContext';

// import SplashScreen from './screens/SplashScreen';
// import LoginScreen from './screens/LoginScreen';

// import CustomerHomeScreen from './screens/customer/CustomerHomeScreen.js';

// import ExploreVenturesScreen, {
//   VentureDetailsScreen,
// } from './screens/customer/ExploreVenturesScreen';

// import LayoutSelectScreen, {
//   PlotDetailsScreen,
// } from './screens/customer/LayoutPlanFlowScreens';

// import ViewUnitsScreen from './screens/customer/ViewUnitsScreen';

// import BookSiteVisitScreen from './screens/customer/BookSiteVisitScreen';

// import ReservePaymentSummaryScreen, {
//   PaymentSuccessScreen,
// } from './screens/customer/ReservePaymentSummaryScreen';

// import MyBookingsScreen from './screens/customer/MyBookingsScreen';
// import { BookingDetailsScreen } from './screens/customer/MyBookingsScreen';

// import WishlistScreen from './screens/customer/WishlistScreen';
// import { WishlistDetailsScreen } from './screens/customer/WishlistScreen';

// import CustomerProfileScreen from './screens/customer/CustomerProfileScreen';
// import { PersonalDetailsScreen } from './screens/customer/CustomerProfileScreen';

// import BookingDocumentsScreen from './screens/customer/BookingDocumentsScreen';
// import { BookingDocumentViewScreen } from './screens/customer/BookingDocumentsScreen';

// import { SaveDocumentsScreen } from './screens/customer/SavedDocumentsScreen';

// import CustomerNotificationScreen from './screens/customer/CustomerNotificationScreen';
// import { CustomerNotificationDetailScreen } from './screens/customer/CustomerNotificationScreen';

// import SupportScreen from './screens/customer/SupportScreen';
// import { CustomerAIAssistantScreen } from './screens/customer/SupportScreen';
// import { CustomerLiveChatScreen } from './screens/customer/SupportScreen';
// import { CustomerCallSupportScreen } from './screens/customer/SupportScreen';
// import { CustomerEmailSupportScreen } from './screens/customer/SupportScreen';
// import { CustomerRaiseTicketScreen } from './screens/customer/SupportScreen';
// import { CustomerFAQDetailScreen } from './screens/customer/SupportScreen';

// // Employee
// import EmployeeDashboardScreen from './screens/SalesExecutive/EmployeeDashboardScreen';
// import InventoryScreen from './screens/SalesExecutive/InventoryScreen';
// import BookingActivityScreen from './screens/SalesExecutive/BookingActivityScreen';
// import SiteVisitsScreen from './screens/SalesExecutive/SiteVisitsScreen';
// import EmployeeProfileScreen from './screens/SalesExecutive/EmployeeProfileScreen';

// // Sales Manager
// import SMDashboardScreen from './screens/Sales Manager/Smdashboardscreen';
// import SMLeadsScreen from './screens/Sales Manager/Smleadsscreen';
// import SMCRMScreen from './screens/Sales Manager/Smcrmscreen';
// import SMReportsScreen from './screens/Sales Manager/Smreportsscreen';
// import SMProfileScreen from './screens/Sales Manager/Smprofilescreen';

// // Marketing Executive
// import MEDashboardScreen from './screens/MarketingExecutive/MEDashboardScreen';
// import MEAssignedTasksScreen from './screens/MarketingExecutive/MEAssignedTasksScreen';
// import METaskDetailsScreen from './screens/MarketingExecutive/METaskDetailsScreen';
// import MESubmitCompletedWorkScreen from './screens/MarketingExecutive/MESubmitCompletedWorkScreen';
// import MESubmissionHistoryScreen from './screens/MarketingExecutive/MESubmissionHistoryScreen';
// import MELeaveIssueScreen from './screens/MarketingExecutive/MELeaveIssueScreen';
// import MELeaveStatusScreen from './screens/MarketingExecutive/MELeaveStatusScreen';
// import MEIssueStatusScreen from './screens/MarketingExecutive/MEIssueStatusScreen';
// import MEProfileScreen from './screens/MarketingExecutive/MEProfileScreen';

// // HR Administration
// import HRDashboardScreen from './screens/HRAdministration/HRDashboardScreen';
// import HREmployeesScreen from './screens/HRAdministration/HREmployeesScreen';
// import HRAddEmployeeScreen from './screens/HRAdministration/HRAddEmployeeScreen';
// import HREmployeeDetailsScreen from './screens/HRAdministration/HREmployeeDetailsScreen';
// import HRAttendanceScreen from './screens/HRAdministration/HRAttendanceScreen';
// import HRAttendanceDetailsScreen from './screens/HRAdministration/HRAttendanceDetailsScreen';
// import HRLeaveRequestsScreen from './screens/HRAdministration/HRLeaveRequestsScreen';
// import HRLeaveDetailsScreen from './screens/HRAdministration/HRLeaveDetailsScreen';
// import HRRecruitmentScreen from './screens/HRAdministration/HRRecruitmentScreen';
// import HRJobOpeningsScreen from './screens/HRAdministration/HRJobOpeningsScreen';
// import HRApplicantsScreen from './screens/HRAdministration/HRApplicantsScreen';
// import HRApplicantDetailsScreen from './screens/HRAdministration/HRApplicantDetailsScreen';
// import HRPoliciesScreen from './screens/HRAdministration/HRPoliciesScreen';
// import HRPolicyDetailsScreen from './screens/HRAdministration/HRPolicyDetailsScreen';
// import HRPayrollCoordinationScreen from './screens/HRAdministration/HRPayrollCoordinationScreen';
// import HRProfileScreen from './screens/HRAdministration/HRProfileScreen';

// // Telle Caller
// import TEDashboardScreen from './screens/tellercallerexecutive/TEDashboardScreen.js';
// import TEAssignedTasksScreen from './screens/tellercallerexecutive/TEAssignedTasksScreen.js';
// import TETaskDetailsScreen from './screens/tellercallerexecutive/TETaskDetailsScreen.js';
// import TESubmitCompletedWorkScreen from './screens/tellercallerexecutive/TESubmitCompletedWorkScreen.js';
// import TESubmissionHistoryScreen from './screens/tellercallerexecutive/TESubmissionHistoryScreen.js';
// import TELeaveIssueScreen from './screens/tellercallerexecutive/TELeaveIssueScreen.js';
// import TELeaveStatusScreen from './screens/tellercallerexecutive/TELeaveStatusScreen.js';
// import TEIssueStatusScreen from './screenS/tellercallerexecutive/TEIssueStatusScreen.js';
// import TEProfileScreen from './screens/tellercallerexecutive/TEProfileScreen.js';

// // Department Manager
// import DepartmentManagerDashboardScreen from './screens/DepartmentManager/DepartmentManagerDashboardScreen';
// import DepartmentReportsScreen from './screens/DepartmentManager/DepartmentReportsScreen';
// import { DepartmentReportDetailsScreen } from './screens/DepartmentManager/DepartmentReportsScreen';
// import DepartmentTeamKPIsScreen from './screens/DepartmentManager/DepartmentTeamKPIsScreen';
// import { DepartmentPerformanceScreen } from './screens/DepartmentManager/DepartmentTeamKPIsScreen';
// import DepartmentTeamMembersScreen from './screens/DepartmentManager/DepartmentTeamMembersScreen';
// import { DepartmentTeamMemberDetailsScreen } from './screens/DepartmentManager/DepartmentTeamMembersScreen';
// import DepartmentReviewQueueScreen from './screens/DepartmentManager/DepartmentReviewQueueScreen';
// import DepartmentCoordinationScreen from './screens/DepartmentManager/DepartmentCoordinationScreen';
// import { DepartmentCoordinationDetailsScreen } from './screens/DepartmentManager/DepartmentCoordinationScreen';
// import DepartmentProfileScreen from './screens/DepartmentManager/DepartmentProfile';

// // Telecaller Manager
// import TMDashboardScreen from './screens/telecallermanager/TMDashboardScreen.js';
// import TMProfileScreen from './screens/telecallermanager/TMProfileScreen.js';
// import TMAddExecutiveScreen from './screens/telecallermanager/TMAddExecutiveScreen.js';
// import TMExecutiveListScreen from './screens/telecallermanager/TMExecutiveListScreen.js';
// import TMAssignPDFWorkScreen from './screens/telecallermanager/TMAssignPDFWorkScreen.js';
// import TMSubmittedWorkReviewScreen from './screens/telecallermanager/TMSubmittedWorkReviewScreen.js';
// import TMExecutivePerformanceScreen from './screens/telecallermanager/TMExecutivePerformanceScreen.js';
// import TMLeaveRequestsScreen from './screens/telecallermanager/TMLeaveRequestsScreen.js';
// import TMExecutiveIssuesScreen from './screens/telecallermanager/TMExecutiveIssuesScreen.js';
// import TMMonthlyReportToAdminScreen from './screens/telecallermanager/TMMonthlyReportToAdminScreen.js';
// import TMPersonalDetailsScreen from './screens/telecallermanager/TMPersonalDetailsScreen.js';
// import TMAccountSettingsScreen from './screens/telecallermanager/TMAccountSettingsScreen.js';
// import TMNotificationsScreen from './screens/telecallermanager/TMNotificationsScreen.js';
// import TMSupportScreen from './screens/telecallermanager/TMSupportScreen.js';
// import TMBookingScreen from './screens/telecallermanager/TMBookingScreen.js';
// import TMVisitScreen from './screens/telecallermanager/TMVisitScreen.js';


// // Marketing Manager
// import MarketingManagerDashboardScreen from './screens/manager/MarketingManagerDashboardScreen.js';
// import MarketingManagerProfileScreen from './screens/manager/MarketingManagerProfileScreen';
// import MMAddExecutiveScreen from './screens/manager/MMAddExecutiveScreen';
// import MMExecutiveListScreen from './screens/manager/MMExecutiveListScreen';
// import MMAssignPDFWorkScreen from './screens/manager/MMAssignPDFWorkScreen';
// import MMSubmittedWorkReviewScreen from './screens/manager/MMSubmittedWorkReviewScreen';
// import MMExecutivePerformanceScreen from './screens/manager/MMExecutivePerformanceScreen';
// import MMLeaveRequestsScreen from './screens/manager/MMLeaveRequestsScreen';
// import MMExecutiveIssuesScreen from './screens/manager/MMExecutiveIssuesScreen';
// import MMMonthlyReportToAdminScreen from './screens/manager/MMMonthlyReportToAdminScreen';
// import MarketingManagerPersonalDetailsScreen from './screens/manager/MarketingManagerPersonalDetailsScreen';
// import MarketingManagerAccountSettingsScreen from './screens/manager/MarketingManagerAccountSettingsScreen';
// import MarketingManagerNotificationsScreen from './screens/manager/MarketingManagerNotificationsScreen';
// import MarketingManagerSupportScreen from './screens/manager/MarketingManagerSupportScreen';
// import MMBookingScreen from './screens/manager/MMBookingScreen.js';
// import MMVisitScreen from './screens/manager/MMVisitScreen.js';

// // Accounts & Finance
// import FinanceDashboardScreen from './screens/accountingfinance/FinanceDashboardScreen';
// import CustomerPaymentsScreen from './screens/accountingfinance/CustomerPaymentsScreen';
// import PaymentDetailsScreen from './screens/accountingfinance/PaymentDetailsScreen';
// import CollectionsLedgerScreen from './screens/accountingfinance/CollectionsLedgerScreen';
// import VendorPaymentsScreen from './screens/accountingfinance/VendorPaymentsScreen';
// import VendorPaymentDetailsScreen from './screens/accountingfinance/VendorPaymentDetailsScreen';
// import BudgetManagementScreen from './screens/accountingfinance/BudgetManagementScreen';
// import FinancialReportsScreen from './screens/accountingfinance/FinancialReportsScreen';
// import EmployeePayrollDetailsScreen from './screens/accountingfinance/EmployeePayrollDetailsScreen';
// import PayrollProcessingScreen from './screens/accountingfinance/PayrollProcessingScreen';
// import FinanceProfileScreen from './screens/accountingfinance/FinanceProfileScreen';

// // Operations Head
// import OperationsDashboardScreen from './screens/operations/OperationsDashboardScreen';
// import OperationsSalesScreen from './screens/operations/OperationsSalesScreen';
// import OperationsCRMScreen from './screens/operations/OperationsCRMScreen';
// import OperationsMarketingScreen from './screens/operations/OperationsMarketingScreen';
// import OperationsHRMSScreen from './screens/operations/OperationsHRMSScreen';
// import OperationsFinanceMonitorScreen from './screens/operations/OperationsFinanceMonitorScreen';
// import OperationsPerformanceScreen from './screens/operations/OperationsPerformanceScreen';
// import OperationsReportsCenterScreen from './screens/operations/OperationsReportsCenterScreen';
// import OperationsApprovalsScreen from './screens/operations/OperationsApprovalsScreen';
// import OperationsCoordinationHubScreen from './screens/operations/OperationsCoordinationHubScreen';
// import OperationsProfileScreen from './screens/operations/OperationsProfileScreen';
// import OperationsActivityDetailsScreen from './screens/operations/OperationsActivityDetailsScreen';
// import OperationsTeamDetailsScreen from './screens/operations/OperationsTeamDetailsScreen';
// import OperationsLeadActivityDetailsScreen from './screens/operations/OperationsLeadActivityDetailsScreen';
// import OperationsCFDetailsScreen from './screens/operations/OperationsCFDetailsScreen';
// import OperationsCRReportDetailsScreen from './screens/operations/OperationsCRReportDetailsScreen';
// import OperationsCampaignDetailsScreen from './screens/operations/OperationsCampaignDetailsScreen';
// import OperationsMktgActivityDetailsScreen from './screens/operations/OperationsMktgActivityDetailsScreen';
// import OperationsAllSalesTeamsScreen from './screens/operations/OperationsAllSalesTeamsScreen';
// import OperationsAllLeadActivitiesScreen from './screens/operations/OperationsAllLeadActivitiesScreen';
// import OperationsHRReportDetailsScreen from './screens/operations/OperationsHRReportDetailsScreen';
// import OperationsVentureScreen from './screens/operations/OperationsVentureScreen';
// import OperationManageEmployeeScreen from './screens/operations/OperationManageEmployeeScreen';
// import OperationAllBookingScreen from './screens/operations/OperationAllBookingScreen';
// import OperationSiteVisitRequestsScreen from './screens/operations/OperationSiteVisitRequestsScreen';

// const Stack = createNativeStackNavigator();

// export default function App() {
//   return (
//     <AppProvider>
//       <NavigationContainer>
//         <Stack.Navigator
//           initialRouteName="Splash"
//           screenOptions={{
//             headerShown: false,
//             animation: 'slide_from_right',
//             contentStyle: {
//               backgroundColor: '#FFFFFF',
//             },
//           }}
//         >
//           <Stack.Screen name="Splash" component={SplashScreen} />
//           <Stack.Screen name="Login" component={LoginScreen} />

//           {/* Customer Flow */}
//           <Stack.Screen name="CustomerHome" component={CustomerHomeScreen} />
//           <Stack.Screen name="ExploreVentures" component={ExploreVenturesScreen} />
//           <Stack.Screen name="VentureDetails" component={VentureDetailsScreen} />
//           <Stack.Screen name="LayoutSelect" component={LayoutSelectScreen} />
//           <Stack.Screen name="ViewUnits" component={ViewUnitsScreen} />
//           <Stack.Screen name="ViewDetails" component={PlotDetailsScreen} />
//           <Stack.Screen name="PlotDetails" component={PlotDetailsScreen} />
//           <Stack.Screen name="BookSiteVisit" component={BookSiteVisitScreen} />
//           <Stack.Screen name="ReservePaymentSummary" component={ReservePaymentSummaryScreen} />
//           <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} />
//           <Stack.Screen name="MyBookings" component={MyBookingsScreen} />
//           <Stack.Screen name="BookingDetails" component={BookingDetailsScreen} />
//           <Stack.Screen name="Wishlist" component={WishlistScreen} />
//           <Stack.Screen name="WishlistDetails" component={WishlistDetailsScreen} />
//           <Stack.Screen name="CustomerProfile" component={CustomerProfileScreen} />
//           <Stack.Screen name="PersonalDetailsScreen" component={PersonalDetailsScreen} />
//           <Stack.Screen name="BookingDocumentsScreen" component={BookingDocumentsScreen} />
//           <Stack.Screen name="BookingDocumentViewScreen" component={BookingDocumentViewScreen} />
//           <Stack.Screen name="SaveDocumentsScreen" component={SaveDocumentsScreen} />
//           <Stack.Screen name="CustomerNotificationScreen" component={CustomerNotificationScreen} />
//           <Stack.Screen name="CustomerNotificationDetailScreen" component={CustomerNotificationDetailScreen} />
//           <Stack.Screen name="SupportScreen" component={SupportScreen} />
//           <Stack.Screen name="CustomerSupportScreen" component={SupportScreen} />
//           <Stack.Screen name="CustomerAIAssistantScreen" component={CustomerAIAssistantScreen} />
//           <Stack.Screen name="CustomerLiveChatScreen" component={CustomerLiveChatScreen} />
//           <Stack.Screen name="CustomerCallSupportScreen" component={CustomerCallSupportScreen} />
//           <Stack.Screen name="CustomerEmailSupportScreen" component={CustomerEmailSupportScreen} />
//           <Stack.Screen name="CustomerRaiseTicketScreen" component={CustomerRaiseTicketScreen} />
//           <Stack.Screen name="CustomerFAQDetailScreen" component={CustomerFAQDetailScreen} />

//           {/* Employee Flow */}
//           <Stack.Screen name="EmployeeDashboard" component={EmployeeDashboardScreen} />
//           <Stack.Screen name="Inventory" component={InventoryScreen} />
//           <Stack.Screen name="BookingActivity" component={BookingActivityScreen} />
//           <Stack.Screen name="SiteVisits" component={SiteVisitsScreen} />
//           <Stack.Screen name="EmployeeProfile" component={EmployeeProfileScreen} />

//           {/* Sales Manager Flow */}
//           <Stack.Screen name="SMDashboard" component={SMDashboardScreen} />
//           <Stack.Screen name="SMLeads" component={SMLeadsScreen} />
//           <Stack.Screen name="SMCRM" component={SMCRMScreen} />
//           <Stack.Screen name="SMReports" component={SMReportsScreen} />
//           <Stack.Screen name="SMProfile" component={SMProfileScreen} />

//           {/* Marketing Executive Flow */}
//           <Stack.Screen name="MEDashboard" component={MEDashboardScreen} />
//           <Stack.Screen name="MEAssignedTasks" component={MEAssignedTasksScreen} />
//           <Stack.Screen name="METaskDetails" component={METaskDetailsScreen} />
//           <Stack.Screen name="MESubmitCompletedWork" component={MESubmitCompletedWorkScreen} />
//           <Stack.Screen name="MESubmissionHistory" component={MESubmissionHistoryScreen} />

//           <Stack.Screen name="MELeaveIssue" component={MELeaveIssueScreen} />
//           <Stack.Screen name="MERequests" component={MELeaveIssueScreen} />
//           <Stack.Screen name="MELeaveIssueScreen" component={MELeaveIssueScreen} />

//           <Stack.Screen name="MELeaveStatus" component={MELeaveStatusScreen} />
//           <Stack.Screen name="MEIssueStatus" component={MEIssueStatusScreen} />
//           <Stack.Screen name="MEProfile" component={MEProfileScreen} />

//           {/* HR Flow */}
//           <Stack.Screen name="HRDashboard" component={HRDashboardScreen} />
//           <Stack.Screen name="HREmployees" component={HREmployeesScreen} />
//           <Stack.Screen name="HRAddEmployee" component={HRAddEmployeeScreen} />
//           <Stack.Screen name="HREmployeeDetails" component={HREmployeeDetailsScreen} />
//           <Stack.Screen name="HRAttendance" component={HRAttendanceScreen} />
//           <Stack.Screen name="HRAttendanceDetails" component={HRAttendanceDetailsScreen} />
//           <Stack.Screen name="HRLeaveRequests" component={HRLeaveRequestsScreen} />
//           <Stack.Screen name="HRLeaveDetails" component={HRLeaveDetailsScreen} />
//           <Stack.Screen name="HRRecruitment" component={HRRecruitmentScreen} />
//           <Stack.Screen name="HRJobOpenings" component={HRJobOpeningsScreen} />
//           <Stack.Screen name="HRApplicants" component={HRApplicantsScreen} />
//           <Stack.Screen name="HRApplicantDetails" component={HRApplicantDetailsScreen} />
//           <Stack.Screen name="HRPolicies" component={HRPoliciesScreen} />
//           <Stack.Screen name="HRPolicyDetails" component={HRPolicyDetailsScreen} />
//           <Stack.Screen name="HRPayrollCoordination" component={HRPayrollCoordinationScreen} />
//           <Stack.Screen name="HRProfile" component={HRProfileScreen} />

//           {/* Telle Caller */}
//           <Stack.Screen name="TellecallerDashboard" component={TellecallerDashboardScreen} />
//           <Stack.Screen name="TellecallerInteractions" component={TellecallerInteractionsScreen} />
//           <Stack.Screen name="TellecallerFollowUps" component={TellecallerFollowUpsScreen} />
//           <Stack.Screen name="TellecallerLeads" component={TellecallerLeadsScreen} />
//           <Stack.Screen name="TellecallerProfile" component={TellecallerProfileScreen} />

//           {/* Department Manager */}
//           <Stack.Screen name="DepartmentManagerDashboard" component={DepartmentManagerDashboardScreen} />
//           <Stack.Screen name="DepartmentReports" component={DepartmentReportsScreen} />
//           <Stack.Screen name="DepartmentReportDetails" component={DepartmentReportDetailsScreen} />
//           <Stack.Screen name="DepartmentTeamKPIs" component={DepartmentTeamKPIsScreen} />
//           <Stack.Screen name="DepartmentPerformance" component={DepartmentPerformanceScreen} />
//           <Stack.Screen name="DepartmentTeamMembers" component={DepartmentTeamMembersScreen} />
//           <Stack.Screen name="DepartmentTeamMemberDetails" component={DepartmentTeamMemberDetailsScreen} />
//           <Stack.Screen name="DepartmentReviewQueue" component={DepartmentReviewQueueScreen} />
//           <Stack.Screen name="DepartmentCoordination" component={DepartmentCoordinationScreen} />
//           <Stack.Screen name="DepartmentCoordinationDetails" component={DepartmentCoordinationDetailsScreen} />
//           <Stack.Screen name="DepartmentManagerProfile" component={DepartmentProfileScreen} />

//           {/* Telecaller Manager Flow */}
//           <Stack.Screen name="TelecallerManagerDashboard" component={TelecallerManagerDashboardScreen} />
//           <Stack.Screen name="ManageTelecalling" component={ManageTelecallingScreen} />
//           <Stack.Screen name="LeadAnalytics" component={LeadAnalyticsScreen} />
//           <Stack.Screen name="BookingCoordinationReports" component={BookingCoordinationReportsScreen} />
//           <Stack.Screen name="TelecallerTeamData" component={TelecallerTeamDataScreen} />
//           <Stack.Screen name="AddTelecallerEmployee" component={AddTelecallerEmployeeScreen} />
//           <Stack.Screen name="TelecallerManagerProfile" component={TelecallerManagerProfileScreen} />

//           {/* Marketing Manager Flow */}
//           <Stack.Screen name="MarketingManagerDashboard" component={MarketingManagerDashboardScreen} />
//           <Stack.Screen name="MMAddExecutive" component={MMAddExecutiveScreen} />
//           <Stack.Screen name="MMExecutiveList" component={MMExecutiveListScreen} />
//           <Stack.Screen name="MMAssignPDFWork" component={MMAssignPDFWorkScreen} />
//           <Stack.Screen name="MMSubmittedWorkReview" component={MMSubmittedWorkReviewScreen} />
//           <Stack.Screen name="MMExecutivePerformance" component={MMExecutivePerformanceScreen} />
//           <Stack.Screen name="MMLeaveRequests" component={MMLeaveRequestsScreen} />
//           <Stack.Screen name="MMExecutiveIssues" component={MMExecutiveIssuesScreen} />
//           <Stack.Screen name="MMMonthlyReportToAdmin" component={MMMonthlyReportToAdminScreen} />
//           <Stack.Screen name="MarketingManagerProfile" component={MarketingManagerProfileScreen} />
//           <Stack.Screen name="MarketingManagerPersonalDetails" component={MarketingManagerPersonalDetailsScreen} />
//           <Stack.Screen name="MarketingManagerAccountSettings" component={MarketingManagerAccountSettingsScreen} />
//           <Stack.Screen name="MarketingManagerNotifications" component={MarketingManagerNotificationsScreen} />
//           <Stack.Screen name="MarketingManagerSupport" component={MarketingManagerSupportScreen} />
//           <Stack.Screen name="MMBookingScreen" component={MMBookingScreen} />
//           <Stack.Screen name="MMVisitScreen" component={MMVisitScreen} />

//           {/* Accounts & Finance Flow */}
//           <Stack.Screen name="FinanceDashboard" component={FinanceDashboardScreen} />
//           <Stack.Screen name="CustomerPayments" component={CustomerPaymentsScreen} />
//           <Stack.Screen name="PaymentDetails" component={PaymentDetailsScreen} />
//           <Stack.Screen name="CollectionsLedger" component={CollectionsLedgerScreen} />
//           <Stack.Screen name="VendorPayments" component={VendorPaymentsScreen} />
//           <Stack.Screen name="VendorPaymentDetails" component={VendorPaymentDetailsScreen} />
//           <Stack.Screen name="BudgetManagement" component={BudgetManagementScreen} />
//           <Stack.Screen name="FinancialReports" component={FinancialReportsScreen} />
//           <Stack.Screen name="EmployeePayrollDetails" component={EmployeePayrollDetailsScreen} />
//           <Stack.Screen name="PayrollProcessing" component={PayrollProcessingScreen} />
//           <Stack.Screen name="FinanceProfile" component={FinanceProfileScreen} />

//           {/* Operations Head Flow */}
//           <Stack.Screen name="OperationsDashboard" component={OperationsDashboardScreen} />
//           <Stack.Screen name="OperationsSales" component={OperationsSalesScreen} />
//           <Stack.Screen name="OperationsCRM" component={OperationsCRMScreen} />
//           <Stack.Screen name="OperationsMarketing" component={OperationsMarketingScreen} />
//           <Stack.Screen name="OperationsHRMS" component={OperationsHRMSScreen} />
//           <Stack.Screen name="OperationsFinanceMonitor" component={OperationsFinanceMonitorScreen} />
//           <Stack.Screen name="OperationsPerformance" component={OperationsPerformanceScreen} />
//           <Stack.Screen name="OperationsReportsCenter" component={OperationsReportsCenterScreen} />
//           <Stack.Screen name="OperationsApprovals" component={OperationsApprovalsScreen} />
//           <Stack.Screen name="OperationsCoordinationHub" component={OperationsCoordinationHubScreen} />
//           <Stack.Screen name="OperationsActivityDetails" component={OperationsActivityDetailsScreen} />
//           <Stack.Screen name="OperationsTeamDetails" component={OperationsTeamDetailsScreen} />
//           <Stack.Screen name="OperationsLeadActivityDetails" component={OperationsLeadActivityDetailsScreen} />
//           <Stack.Screen name="OperationsCFDetails" component={OperationsCFDetailsScreen} />
//           <Stack.Screen name="OperationsCRReportDetails" component={OperationsCRReportDetailsScreen} />
//           <Stack.Screen name="OperationsCampaignDetails" component={OperationsCampaignDetailsScreen} />
//           <Stack.Screen name="OperationsMktgActivityDetails" component={OperationsMktgActivityDetailsScreen} />
//           <Stack.Screen name="OperationsAllSalesTeams" component={OperationsAllSalesTeamsScreen} />
//           <Stack.Screen name="OperationsAllLeadActivities" component={OperationsAllLeadActivitiesScreen} />
//           <Stack.Screen name="OperationsHRReportDetails" component={OperationsHRReportDetailsScreen} />
//           <Stack.Screen name="OperationsProfile" component={OperationsProfileScreen} />
//           <Stack.Screen name="OperationsVenture" component={OperationsVentureScreen} />
//           <Stack.Screen name="OperationManageEmployee" component={OperationManageEmployeeScreen} />
//           <Stack.Screen name="OperationsEmployees" component={OperationManageEmployeeScreen} />
//           <Stack.Screen name="OperationsEmployeeManagement" component={OperationManageEmployeeScreen} />
//           <Stack.Screen name="OperationAllBooking" component={OperationAllBookingScreen} />
//           <Stack.Screen name="OperationsBookings" component={OperationAllBookingScreen} />
//           <Stack.Screen name="OperationsBookingManagement" component={OperationAllBookingScreen} />
//           <Stack.Screen name="OperationSiteVisitRequests" component={OperationSiteVisitRequestsScreen} />
//           <Stack.Screen name="OperationsVisits" component={OperationSiteVisitRequestsScreen} />
//           <Stack.Screen name="OperationsSiteVisits" component={OperationSiteVisitRequestsScreen} />
//           <Stack.Screen name="SiteVisitRequests" component={OperationSiteVisitRequestsScreen} />

//           {/* Admin route aliases: Admin = Operations Head module */}
//           <Stack.Screen name="AdminDashboard" component={OperationsDashboardScreen} />
//           <Stack.Screen name="Admin" component={OperationsDashboardScreen} />
//           <Stack.Screen name="VentureManagement" component={OperationsVentureScreen} />
//           <Stack.Screen name="ManageLayouts" component={OperationsVentureScreen} />
//           <Stack.Screen name="ManageEmployees" component={OperationManageEmployeeScreen} />
//           <Stack.Screen name="AllBookings" component={OperationAllBookingScreen} />
//           <Stack.Screen name="PaymentVerification" component={OperationsFinanceMonitorScreen} />
//           <Stack.Screen name="AdminProfile" component={OperationsProfileScreen} />
//           <Stack.Screen name="OperationsIssues" component={OperationsApprovalsScreen} />
//           <Stack.Screen name="OperationIssues" component={OperationsApprovalsScreen} />
//         </Stack.Navigator>
//       </NavigationContainer>
//     </AppProvider>
//   );
// }







































import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AppProvider } from './context/AppContext';

import SplashScreen from './screens/SplashScreen.js';
import LoginScreen from './screens/LoginScreen';

// Customer
import CustomerHomeScreen from './screens/customer/CustomerHomeScreen.js';
import ExploreVenturesScreen, {
  VentureDetailsScreen,
} from './screens/customer/ExploreVenturesScreen';
import LayoutSelectScreen, {
  PlotDetailsScreen,
} from './screens/customer/LayoutPlanFlowScreens';
import ViewUnitsScreen from './screens/customer/ViewUnitsScreen';
import BookSiteVisitScreen from './screens/customer/BookSiteVisitScreen';
import ReservePaymentSummaryScreen, {
  PaymentSuccessScreen,
} from './screens/customer/ReservePaymentSummaryScreen';
import MyBookingsScreen from './screens/customer/MyBookingsScreen';
import { BookingDetailsScreen } from './screens/customer/MyBookingsScreen';
import WishlistScreen from './screens/customer/WishlistScreen';
import { WishlistDetailsScreen } from './screens/customer/WishlistScreen';
import CustomerProfileScreen from './screens/customer/CustomerProfileScreen';
import { PersonalDetailsScreen } from './screens/customer/CustomerProfileScreen';
import BookingDocumentsScreen from './screens/customer/BookingDocumentsScreen';
import { BookingDocumentViewScreen } from './screens/customer/BookingDocumentsScreen';
import { SaveDocumentsScreen } from './screens/customer/SavedDocumentsScreen';
import CustomerNotificationScreen from './screens/customer/CustomerNotificationScreen';
import { CustomerNotificationDetailScreen } from './screens/customer/CustomerNotificationScreen';
import SupportScreen from './screens/customer/SupportScreen';
import { CustomerAIAssistantScreen } from './screens/customer/SupportScreen';
import { CustomerLiveChatScreen } from './screens/customer/SupportScreen';
import { CustomerCallSupportScreen } from './screens/customer/SupportScreen';
import { CustomerEmailSupportScreen } from './screens/customer/SupportScreen';
import { CustomerRaiseTicketScreen } from './screens/customer/SupportScreen';
import { CustomerMessageAdminScreen } from './screens/customer/SupportScreen';
import { CustomerFAQDetailScreen } from './screens/customer/SupportScreen';

// Sales Executive
import SEDashboardScreen from './screens/SalesExecutive/SalesExecutive/SEDashboardScreen.js';
import SEAssignedTasksScreen from './screens/SalesExecutive/SalesExecutive/SEAssignedTasksScreen.js';
import SETaskDetailsScreen from './screens/SalesExecutive/SalesExecutive/SETaskDetailsScreen.js';
import SESubmitCompletedWorkScreen from './screens/SalesExecutive/SalesExecutive/SESubmitCompletedWorkScreen.js';
import SESubmissionHistoryScreen from './screens/SalesExecutive/SalesExecutive/SESubmissionHistoryScreen.js';
import SELeaveIssueScreen from './screens/SalesExecutive/SalesExecutive/SELeaveIssueScreen.js';
import SELeaveStatusScreen from './screens/SalesExecutive/SalesExecutive/SELeaveStatusScreen.js';
import SEIssueStatusScreen from './screens/SalesExecutive/SalesExecutive/SEIssueStatusScreen.js';
import SEProfileScreen from './screens/SalesExecutive/SalesExecutive/SEProfileScreen.js';

// Sales Manager
import SMDashboardScreen from './screens/Sales Manager/Sales Manager/SMDashboardscreen.js';
import SMExecutiveListScreen from './screens/Sales Manager/Sales Manager/SMExecutiveListScreen.js';
import SMExecutiveIssuesScreen from './screens/Sales Manager/Sales Manager/SMExecutiveIssuesScreen.js';
import SMExecutivePerformanceScreen from './screens/Sales Manager/Sales Manager/SMExecutivePerformanceScreen.js';
import SMMonthlyReportToAdminScreen from './screens/Sales Manager/Sales Manager/SMMonthlyReportToAdminScreen.js';
import SMSubmittedWorkReviewScreen from './screens/Sales Manager/Sales Manager/SMSubmittedWorkReviewScreen.js';
import SMAddExecutiveScreen from './screens/Sales Manager/Sales Manager/SMAddExecutiveScreen.js';
import SMAssignPDFWorkScreen from './screens/Sales Manager/Sales Manager/SMAssignPDFWorkScreen.js';
import SMLeaveRequestsScreen from './screens/Sales Manager/Sales Manager/SMLeaveRequestsScreen.js';
import SMAccountSettingsScreen from './screens/Sales Manager/Sales Manager/SMAccountSettingsScreen.js';
import SMNotificationsScreen from './screens/Sales Manager/Sales Manager/SMNotificationsScreen.js';
import SMPersonalDetailsScreen from './screens/Sales Manager/Sales Manager/SMPersonalDetailsScreen.js';
import SMSupportScreen from './screens/Sales Manager/Sales Manager/SMSupportScreen.js';
import SMBookingScreen from './screens/Sales Manager/Sales Manager/SMBookingScreen.js';
import SMVisitScreen from './screens/Sales Manager/Sales Manager/SMVisitScreen.js';
import SMProfileScreen from './screens/Sales Manager/Sales Manager/SMprofilescreen.js';

// Marketing Executive
import MEDashboardScreen from './screens/MarketingExecutive/MEDashboardScreen';
import MEAssignedTasksScreen from './screens/MarketingExecutive/MEAssignedTasksScreen';
import METaskDetailsScreen from './screens/MarketingExecutive/METaskDetailsScreen';
import MESubmitCompletedWorkScreen from './screens/MarketingExecutive/MESubmitCompletedWorkScreen';
import MESubmissionHistoryScreen from './screens/MarketingExecutive/MESubmissionHistoryScreen';
import MELeaveIssueScreen from './screens/MarketingExecutive/MELeaveIssueScreen';
import MELeaveStatusScreen from './screens/MarketingExecutive/MELeaveStatusScreen';
import MEIssueStatusScreen from './screens/MarketingExecutive/MEIssueStatusScreen';
import MEProfileScreen from './screens/MarketingExecutive/MEProfileScreen';

// HR Administration
import HRDashboardScreen from './screens/HRAdministration/HRDashboardScreen';
import HREmployeesScreen from './screens/HRAdministration/HREmployeesScreen';
import HRAddEmployeeScreen from './screens/HRAdministration/HRAddEmployeeScreen';
import HREmployeeDetailsScreen from './screens/HRAdministration/HREmployeeDetailsScreen';
import HRAttendanceScreen from './screens/HRAdministration/HRAttendanceScreen';
import HRAttendanceDetailsScreen from './screens/HRAdministration/HRAttendanceDetailsScreen';
import HRLeaveRequestsScreen from './screens/HRAdministration/HRLeaveRequestsScreen';
import HRLeaveDetailsScreen from './screens/HRAdministration/HRLeaveDetailsScreen';
import HRRecruitmentScreen from './screens/HRAdministration/HRRecruitmentScreen';
import HRJobOpeningsScreen from './screens/HRAdministration/HRJobOpeningsScreen';
import HRApplicantsScreen from './screens/HRAdministration/HRApplicantsScreen';
import HRApplicantDetailsScreen from './screens/HRAdministration/HRApplicantDetailsScreen';
import HRPoliciesScreen from './screens/HRAdministration/HRPoliciesScreen';
import HRPolicyDetailsScreen from './screens/HRAdministration/HRPolicyDetailsScreen';
import HRPayrollCoordinationScreen from './screens/HRAdministration/HRPayrollCoordinationScreen';
import HRProfileScreen from './screens/HRAdministration/HRProfileScreen';

// Telecaller Executive  ← fixed: was "Telle Caller", path typo fixed too
import TEDashboardScreen from './screens/tellercallerexecutive/TEDashboardScreen.js';
import TEAssignedTasksScreen from './screens/tellercallerexecutive/TEAssignedTasksScreen.js';
import TETaskDetailsScreen from './screens/tellercallerexecutive/TETaskDetailsScreen.js';
import TESubmitCompletedWorkScreen from './screens/tellercallerexecutive/TESubmitCompletedWorkScreen.js';
import TESubmissionHistoryScreen from './screens/tellercallerexecutive/TESubmissionHistoryScreen.js';
import TELeaveIssueScreen from './screens/tellercallerexecutive/TELeaveIssueScreen.js';
import TELeaveStatusScreen from './screens/tellercallerexecutive/TELeaveStatusScreen.js';
import TEIssueStatusScreen from './screens/tellercallerexecutive/TEIssueStatusScreen.js'; // fixed: was './screenS/...'
import TEProfileScreen from './screens/tellercallerexecutive/TEProfileScreen.js';

// Department Manager
import DepartmentManagerDashboardScreen from './screens/DepartmentManager/DepartmentManagerDashboardScreen';
import DepartmentReportsScreen from './screens/DepartmentManager/DepartmentReportsScreen';
import { DepartmentReportDetailsScreen } from './screens/DepartmentManager/DepartmentReportsScreen';
import DepartmentTeamKPIsScreen from './screens/DepartmentManager/DepartmentTeamKPIsScreen';
import { DepartmentPerformanceScreen } from './screens/DepartmentManager/DepartmentTeamKPIsScreen';
import DepartmentTeamMembersScreen from './screens/DepartmentManager/DepartmentTeamMembersScreen';
import { DepartmentTeamMemberDetailsScreen } from './screens/DepartmentManager/DepartmentTeamMembersScreen';
import DepartmentReviewQueueScreen from './screens/DepartmentManager/DepartmentReviewQueueScreen';
import DepartmentCoordinationScreen from './screens/DepartmentManager/DepartmentCoordinationScreen';
import { DepartmentCoordinationDetailsScreen } from './screens/DepartmentManager/DepartmentCoordinationScreen';
import DepartmentProfileScreen from './screens/DepartmentManager/DepartmentProfile';

// Telecaller Manager  ← fixed: now uses the TM* imports that are actually imported
import TMDashboardScreen from './screens/telecallermanager/TMDashboardScreen.js';
import TMProfileScreen from './screens/telecallermanager/TMProfileScreen.js';
import TMAddExecutiveScreen from './screens/telecallermanager/TMAddExecutiveScreen.js';
import TMExecutiveListScreen from './screens/telecallermanager/TMExecutiveListScreen.js';
import TMAssignPDFWorkScreen from './screens/telecallermanager/TMAssignPDFWorkScreen.js';
import TMSubmittedWorkReviewScreen from './screens/telecallermanager/TMSubmittedWorkReviewScreen.js';
import TMExecutivePerformanceScreen from './screens/telecallermanager/TMExecutivePerformanceScreen.js';
import TMLeaveRequestsScreen from './screens/telecallermanager/TMLeaveRequestsScreen.js';
import TMExecutiveIssuesScreen from './screens/telecallermanager/TMExecutiveIssuesScreen.js';
import TMMonthlyReportToAdminScreen from './screens/telecallermanager/TMMonthlyReportToAdminScreen.js';
import TMPersonalDetailsScreen from './screens/telecallermanager/TMPersonalDetailsScreen.js';
import TMAccountSettingsScreen from './screens/telecallermanager/TMAccountSettingsScreen.js';
import TMNotificationsScreen from './screens/telecallermanager/TMNotificationsScreen.js';
import TMSupportScreen from './screens/telecallermanager/TMSupportScreen.js';
import TMBookingScreen from './screens/telecallermanager/TMBookingScreen.js';
import TMVisitScreen from './screens/telecallermanager/TMVisitScreen.js';

// Marketing Manager
import MarketingManagerDashboardScreen from './screens/manager/MarketingManagerDashboardScreen.js';
import MarketingManagerProfileScreen from './screens/manager/MarketingManagerProfileScreen';
import MMAddExecutiveScreen from './screens/manager/MMAddExecutiveScreen';
import MMExecutiveListScreen from './screens/manager/MMExecutiveListScreen';
import MMAssignPDFWorkScreen from './screens/manager/MMAssignPDFWorkScreen';
import MMSubmittedWorkReviewScreen from './screens/manager/MMSubmittedWorkReviewScreen';
import MMExecutivePerformanceScreen from './screens/manager/MMExecutivePerformanceScreen';
import MMLeaveRequestsScreen from './screens/manager/MMLeaveRequestsScreen';
import MMExecutiveIssuesScreen from './screens/manager/MMExecutiveIssuesScreen';
import MMMonthlyReportToAdminScreen from './screens/manager/MMMonthlyReportToAdminScreen';
import MarketingManagerPersonalDetailsScreen from './screens/manager/MarketingManagerPersonalDetailsScreen';
import MarketingManagerAccountSettingsScreen from './screens/manager/MarketingManagerAccountSettingsScreen';
import MarketingManagerNotificationsScreen from './screens/manager/MarketingManagerNotificationsScreen';
import MarketingManagerSupportScreen from './screens/manager/MarketingManagerSupportScreen';
import MMBookingScreen from './screens/manager/MMBookingScreen.js';
import MMVisitScreen from './screens/manager/MMVisitScreen.js';

// Accounts & Finance
import FinanceDashboardScreen from './screens/accountingfinance/FinanceDashboardScreen';
import CustomerPaymentsScreen from './screens/accountingfinance/CustomerPaymentsScreen';
import PaymentDetailsScreen from './screens/accountingfinance/PaymentDetailsScreen';
import CollectionsLedgerScreen from './screens/accountingfinance/CollectionsLedgerScreen';
import VendorPaymentsScreen from './screens/accountingfinance/VendorPaymentsScreen';
import VendorPaymentDetailsScreen from './screens/accountingfinance/VendorPaymentDetailsScreen';
import BudgetManagementScreen from './screens/accountingfinance/BudgetManagementScreen';
import FinancialReportsScreen from './screens/accountingfinance/FinancialReportsScreen';
import EmployeePayrollDetailsScreen from './screens/accountingfinance/EmployeePayrollDetailsScreen';
import PayrollProcessingScreen from './screens/accountingfinance/PayrollProcessingScreen';
import FinanceProfileScreen from './screens/accountingfinance/FinanceProfileScreen';

// Operations Head
import OperationsDashboardScreen from './screens/operations/OperationsDashboardScreen';
import OperationsSalesScreen from './screens/operations/OperationsSalesScreen';
import OperationsCRMScreen from './screens/operations/OperationsCRMScreen';
import OperationsMarketingScreen from './screens/operations/OperationsMarketingScreen';
import OperationsHRMSScreen from './screens/operations/OperationsHRMSScreen';
import OperationsFinanceMonitorScreen from './screens/operations/OperationsFinanceMonitorScreen';
import OperationsPerformanceScreen from './screens/operations/OperationsPerformanceScreen';
import OperationsReportsCenterScreen from './screens/operations/OperationsReportsCenterScreen';
import OperationsApprovalsScreen from './screens/operations/OperationsApprovalsScreen';
import OperationsCoordinationHubScreen from './screens/operations/OperationsCoordinationHubScreen';
import OperationsProfileScreen from './screens/operations/OperationsProfileScreen';
import OperationsNotificationScreen from './screens/operations/OperationsNotificationScreen';
import OperationsActivityDetailsScreen from './screens/operations/OperationsActivityDetailsScreen';
import OperationsTeamDetailsScreen from './screens/operations/OperationsTeamDetailsScreen';
import OperationsLeadActivityDetailsScreen from './screens/operations/OperationsLeadActivityDetailsScreen';
import OperationsCFDetailsScreen from './screens/operations/OperationsCFDetailsScreen';
import OperationsCRReportDetailsScreen from './screens/operations/OperationsCRReportDetailsScreen';
import OperationsCampaignDetailsScreen from './screens/operations/OperationsCampaignDetailsScreen';
import OperationsMktgActivityDetailsScreen from './screens/operations/OperationsMktgActivityDetailsScreen';
import OperationsAllSalesTeamsScreen from './screens/operations/OperationsAllSalesTeamsScreen';
import OperationsAllLeadActivitiesScreen from './screens/operations/OperationsAllLeadActivitiesScreen';
import OperationsHRReportDetailsScreen from './screens/operations/OperationsHRReportDetailsScreen';
import OperationsVentureScreen from './screens/operations/OperationsVentureScreen';
import OperationManageEmployeeScreen from './screens/operations/OperationManageEmployeeScreen';
import OperationAllBookingScreen from './screens/operations/OperationAllBookingScreen';
import OperationSiteVisitRequestsScreen from './screens/operations/OperationSiteVisitRequestsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Splash"
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
            contentStyle: {
              backgroundColor: '#FFFFFF',
            },
          }}
        >
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />

          {/* ── Customer Flow ── */}
          <Stack.Screen name="CustomerHome" component={CustomerHomeScreen} />
          <Stack.Screen name="ExploreVentures" component={ExploreVenturesScreen} />
          <Stack.Screen name="VentureDetails" component={VentureDetailsScreen} />
          <Stack.Screen name="LayoutSelect" component={LayoutSelectScreen} />
          <Stack.Screen name="ViewUnits" component={ViewUnitsScreen} />
          <Stack.Screen name="ViewDetails" component={PlotDetailsScreen} />
          <Stack.Screen name="PlotDetails" component={PlotDetailsScreen} />
          <Stack.Screen name="BookSiteVisit" component={BookSiteVisitScreen} />
          <Stack.Screen name="ReservePaymentSummary" component={ReservePaymentSummaryScreen} />
          <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} />
          <Stack.Screen name="MyBookings" component={MyBookingsScreen} />
          <Stack.Screen name="BookingDetails" component={BookingDetailsScreen} />
          <Stack.Screen name="Wishlist" component={WishlistScreen} />
          <Stack.Screen name="WishlistDetails" component={WishlistDetailsScreen} />
          <Stack.Screen name="CustomerProfile" component={CustomerProfileScreen} />
          <Stack.Screen name="PersonalDetailsScreen" component={PersonalDetailsScreen} />
          <Stack.Screen name="BookingDocumentsScreen" component={BookingDocumentsScreen} />
          <Stack.Screen name="BookingDocumentViewScreen" component={BookingDocumentViewScreen} />
          <Stack.Screen name="SaveDocumentsScreen" component={SaveDocumentsScreen} />
          <Stack.Screen name="CustomerNotificationScreen" component={CustomerNotificationScreen} />
          <Stack.Screen name="CustomerNotificationDetailScreen" component={CustomerNotificationDetailScreen} />
          <Stack.Screen name="SupportScreen" component={SupportScreen} />
          <Stack.Screen name="CustomerSupportScreen" component={SupportScreen} />
          <Stack.Screen name="CustomerAIAssistantScreen" component={CustomerAIAssistantScreen} />
          <Stack.Screen name="CustomerLiveChatScreen" component={CustomerLiveChatScreen} />
          <Stack.Screen name="CustomerCallSupportScreen" component={CustomerCallSupportScreen} />
          <Stack.Screen name="CustomerEmailSupportScreen" component={CustomerEmailSupportScreen} />
          <Stack.Screen name="CustomerRaiseTicketScreen" component={CustomerRaiseTicketScreen} />
          <Stack.Screen name="CustomerMessageAdminScreen" component={CustomerMessageAdminScreen} />
          <Stack.Screen name="CustomerMessages" component={CustomerMessageAdminScreen} />
          <Stack.Screen name="CustomerComplaint" component={CustomerMessageAdminScreen} />
          <Stack.Screen name="CustomerFAQDetailScreen" component={CustomerFAQDetailScreen} />

          {/* ── Sales Executive Flow ── */}
           <Stack.Screen name="EmployeeDashboard" component={SEDashboardScreen} /> 
          <Stack.Screen name="SEDashboard" component={SEDashboardScreen} />
          <Stack.Screen name="SEAssignedTasks" component={SEAssignedTasksScreen} />
          <Stack.Screen name="SETaskDetails" component={SETaskDetailsScreen} />
          <Stack.Screen name="SESubmitCompletedWork" component={SESubmitCompletedWorkScreen} />
          <Stack.Screen name="SESubmissionHistory" component={SESubmissionHistoryScreen} />
          <Stack.Screen name="SELeaveIssue" component={SELeaveIssueScreen} />
          <Stack.Screen name="SELeaveStatus" component={SELeaveStatusScreen} />
          <Stack.Screen name="SEIssueStatus" component={SEIssueStatusScreen} />
          <Stack.Screen name="SEProfile" component={SEProfileScreen} />
           <Stack.Screen name="EmployeeProfile" component={SEProfileScreen} /> 

          {/* ── Sales Manager Flow ── */}
          <Stack.Screen name="SMDashboard" component={SMDashboardScreen} />
          <Stack.Screen name="SMExecutiveList" component={SMExecutiveListScreen} />
          <Stack.Screen name="SMCRM" component={SMExecutiveIssuesScreen} />
          <Stack.Screen name="SMReports" component={SMExecutivePerformanceScreen} />
          <Stack.Screen name="SMProfile" component={SMProfileScreen} />
          <Stack.Screen name="SMExecutiveIssues" component={SMExecutiveIssuesScreen} />
          <Stack.Screen name="SMExecutivePerformance" component={SMExecutivePerformanceScreen} />
          <Stack.Screen name="SMMonthlyReportToAdmin" component={SMMonthlyReportToAdminScreen} />
          <Stack.Screen name="SMSubmittedWorkReview" component={SMSubmittedWorkReviewScreen} />
          <Stack.Screen name="SMAddExecutive" component={SMAddExecutiveScreen} />
          <Stack.Screen name="SMAssignPDFWork" component={SMAssignPDFWorkScreen} />
          <Stack.Screen name="SMLeaveRequests" component={SMLeaveRequestsScreen} />
          <Stack.Screen name="SMAccountSettings" component={SMAccountSettingsScreen} />
          <Stack.Screen name="SMNotifications" component={SMNotificationsScreen} />
          <Stack.Screen name="SMPersonalDetails" component={SMPersonalDetailsScreen} />
          <Stack.Screen name="SMSupport" component={SMSupportScreen} />
          <Stack.Screen name="SMBooking" component={SMBookingScreen} />
          <Stack.Screen name="SMVisit" component={SMVisitScreen} />

          {/* ── Marketing Executive Flow ── */}
          <Stack.Screen name="MEDashboard" component={MEDashboardScreen} />
          <Stack.Screen name="MEAssignedTasks" component={MEAssignedTasksScreen} />
          <Stack.Screen name="METaskDetails" component={METaskDetailsScreen} />
          <Stack.Screen name="MESubmitCompletedWork" component={MESubmitCompletedWorkScreen} />
          <Stack.Screen name="MESubmissionHistory" component={MESubmissionHistoryScreen} />
          <Stack.Screen name="MELeaveIssue" component={MELeaveIssueScreen} />
          <Stack.Screen name="MERequests" component={MELeaveIssueScreen} />
          <Stack.Screen name="MELeaveIssueScreen" component={MELeaveIssueScreen} />
          <Stack.Screen name="MELeaveStatus" component={MELeaveStatusScreen} />
          <Stack.Screen name="MEIssueStatus" component={MEIssueStatusScreen} />
          <Stack.Screen name="MEProfile" component={MEProfileScreen} />

          {/* ── HR Administration Flow ── */}
          <Stack.Screen name="HRDashboard" component={HRDashboardScreen} />
          <Stack.Screen name="HREmployees" component={HREmployeesScreen} />
          <Stack.Screen name="HRAddEmployee" component={HRAddEmployeeScreen} />
          <Stack.Screen name="HREmployeeDetails" component={HREmployeeDetailsScreen} />
          <Stack.Screen name="HRAttendance" component={HRAttendanceScreen} />
          <Stack.Screen name="HRAttendanceDetails" component={HRAttendanceDetailsScreen} />
          <Stack.Screen name="HRLeaveRequests" component={HRLeaveRequestsScreen} />
          <Stack.Screen name="HRLeaveDetails" component={HRLeaveDetailsScreen} />
          <Stack.Screen name="HRRecruitment" component={HRRecruitmentScreen} />
          <Stack.Screen name="HRJobOpenings" component={HRJobOpeningsScreen} />
          <Stack.Screen name="HRApplicants" component={HRApplicantsScreen} />
          <Stack.Screen name="HRApplicantDetails" component={HRApplicantDetailsScreen} />
          <Stack.Screen name="HRPolicies" component={HRPoliciesScreen} />
          <Stack.Screen name="HRPolicyDetails" component={HRPolicyDetailsScreen} />
          <Stack.Screen name="HRPayrollCoordination" component={HRPayrollCoordinationScreen} />
          <Stack.Screen name="HRProfile" component={HRProfileScreen} />

          {/* ── Telecaller Executive Flow ── */}
          <Stack.Screen name="TEDashboard" component={TEDashboardScreen} />
          <Stack.Screen name="TEAssignedTasks" component={TEAssignedTasksScreen} />
          <Stack.Screen name="TETaskDetails" component={TETaskDetailsScreen} />
          <Stack.Screen name="TESubmitCompletedWork" component={TESubmitCompletedWorkScreen} />
          <Stack.Screen name="TESubmissionHistory" component={TESubmissionHistoryScreen} />
          <Stack.Screen name="TELeaveIssue" component={TELeaveIssueScreen} />
          <Stack.Screen name="TELeaveStatus" component={TELeaveStatusScreen} />
          <Stack.Screen name="TEIssueStatus" component={TEIssueStatusScreen} />
          <Stack.Screen name="TEProfile" component={TEProfileScreen} />

          {/* ── Department Manager Flow ── */}
          <Stack.Screen name="DepartmentManagerDashboard" component={DepartmentManagerDashboardScreen} />
          <Stack.Screen name="DepartmentReports" component={DepartmentReportsScreen} />
          <Stack.Screen name="DepartmentReportDetails" component={DepartmentReportDetailsScreen} />
          <Stack.Screen name="DepartmentTeamKPIs" component={DepartmentTeamKPIsScreen} />
          <Stack.Screen name="DepartmentPerformance" component={DepartmentPerformanceScreen} />
          <Stack.Screen name="DepartmentTeamMembers" component={DepartmentTeamMembersScreen} />
          <Stack.Screen name="DepartmentTeamMemberDetails" component={DepartmentTeamMemberDetailsScreen} />
          <Stack.Screen name="DepartmentReviewQueue" component={DepartmentReviewQueueScreen} />
          <Stack.Screen name="DepartmentCoordination" component={DepartmentCoordinationScreen} />
          <Stack.Screen name="DepartmentCoordinationDetails" component={DepartmentCoordinationDetailsScreen} />
          <Stack.Screen name="DepartmentManagerProfile" component={DepartmentProfileScreen} />

          {/* ── Telecaller Manager Flow ── */}
          <Stack.Screen name="TMDashboard" component={TMDashboardScreen} />
          <Stack.Screen name="TMAddExecutive" component={TMAddExecutiveScreen} />
          <Stack.Screen name="TMExecutiveList" component={TMExecutiveListScreen} />
          <Stack.Screen name="TMAssignPDFWork" component={TMAssignPDFWorkScreen} />
          <Stack.Screen name="TMSubmittedWorkReview" component={TMSubmittedWorkReviewScreen} />
          <Stack.Screen name="TMExecutivePerformance" component={TMExecutivePerformanceScreen} />
          <Stack.Screen name="TMLeaveRequests" component={TMLeaveRequestsScreen} />
          <Stack.Screen name="TMExecutiveIssues" component={TMExecutiveIssuesScreen} />
          <Stack.Screen name="TMMonthlyReportToAdmin" component={TMMonthlyReportToAdminScreen} />
          <Stack.Screen name="TMPersonalDetails" component={TMPersonalDetailsScreen} />
          <Stack.Screen name="TMAccountSettings" component={TMAccountSettingsScreen} />
          <Stack.Screen name="TMNotifications" component={TMNotificationsScreen} />
          <Stack.Screen name="TMSupport" component={TMSupportScreen} />
          <Stack.Screen name="TMBooking" component={TMBookingScreen} />
          <Stack.Screen name="TMVisit" component={TMVisitScreen} />
          <Stack.Screen name="TMProfile" component={TMProfileScreen} />

          {/* ── Marketing Manager Flow ── */}
          <Stack.Screen name="MarketingManagerDashboard" component={MarketingManagerDashboardScreen} />
          <Stack.Screen name="MMAddExecutive" component={MMAddExecutiveScreen} />
          <Stack.Screen name="MMExecutiveList" component={MMExecutiveListScreen} />
          <Stack.Screen name="MMAssignPDFWork" component={MMAssignPDFWorkScreen} />
          <Stack.Screen name="MMSubmittedWorkReview" component={MMSubmittedWorkReviewScreen} />
          <Stack.Screen name="MMExecutivePerformance" component={MMExecutivePerformanceScreen} />
          <Stack.Screen name="MMLeaveRequests" component={MMLeaveRequestsScreen} />
          <Stack.Screen name="MMExecutiveIssues" component={MMExecutiveIssuesScreen} />
          <Stack.Screen name="MMMonthlyReportToAdmin" component={MMMonthlyReportToAdminScreen} />
          <Stack.Screen name="MarketingManagerProfile" component={MarketingManagerProfileScreen} />
          <Stack.Screen name="MarketingManagerPersonalDetails" component={MarketingManagerPersonalDetailsScreen} />
          <Stack.Screen name="MarketingManagerAccountSettings" component={MarketingManagerAccountSettingsScreen} />
          <Stack.Screen name="MarketingManagerNotifications" component={MarketingManagerNotificationsScreen} />
          <Stack.Screen name="MarketingManagerSupport" component={MarketingManagerSupportScreen} />
          <Stack.Screen name="MMBookingScreen" component={MMBookingScreen} />
          <Stack.Screen name="MMVisitScreen" component={MMVisitScreen} />

          {/* ── Accounts & Finance Flow ── */}
          <Stack.Screen name="FinanceDashboard" component={FinanceDashboardScreen} />
          <Stack.Screen name="CustomerPayments" component={CustomerPaymentsScreen} />
          <Stack.Screen name="PaymentDetails" component={PaymentDetailsScreen} />
          <Stack.Screen name="CollectionsLedger" component={CollectionsLedgerScreen} />
          <Stack.Screen name="VendorPayments" component={VendorPaymentsScreen} />
          <Stack.Screen name="VendorPaymentDetails" component={VendorPaymentDetailsScreen} />
          <Stack.Screen name="BudgetManagement" component={BudgetManagementScreen} />
          <Stack.Screen name="FinancialReports" component={FinancialReportsScreen} />
          <Stack.Screen name="EmployeePayrollDetails" component={EmployeePayrollDetailsScreen} />
          <Stack.Screen name="PayrollProcessing" component={PayrollProcessingScreen} />
          <Stack.Screen name="FinanceProfile" component={FinanceProfileScreen} />

          {/* ── Operations Head Flow ── */}
          <Stack.Screen name="OperationsDashboard" component={OperationsDashboardScreen} />
          <Stack.Screen name="OperationsSales" component={OperationsSalesScreen} />
          <Stack.Screen name="OperationsCRM" component={OperationsCRMScreen} />
          <Stack.Screen name="OperationsMarketing" component={OperationsMarketingScreen} />
          <Stack.Screen name="OperationsHRMS" component={OperationsHRMSScreen} />
          <Stack.Screen name="OperationsFinanceMonitor" component={OperationsFinanceMonitorScreen} />
          <Stack.Screen name="OperationsPerformance" component={OperationsPerformanceScreen} />
          <Stack.Screen name="OperationsReportsCenter" component={OperationsReportsCenterScreen} />
          <Stack.Screen name="OperationsApprovals" component={OperationsApprovalsScreen} />
          <Stack.Screen name="OperationsCoordinationHub" component={OperationsCoordinationHubScreen} />
          <Stack.Screen name="OperationsActivityDetails" component={OperationsActivityDetailsScreen} />
          <Stack.Screen name="OperationsTeamDetails" component={OperationsTeamDetailsScreen} />
          <Stack.Screen name="OperationsLeadActivityDetails" component={OperationsLeadActivityDetailsScreen} />
          <Stack.Screen name="OperationsCFDetails" component={OperationsCFDetailsScreen} />
          <Stack.Screen name="OperationsCRReportDetails" component={OperationsCRReportDetailsScreen} />
          <Stack.Screen name="OperationsCampaignDetails" component={OperationsCampaignDetailsScreen} />
          <Stack.Screen name="OperationsMktgActivityDetails" component={OperationsMktgActivityDetailsScreen} />
          <Stack.Screen name="OperationsAllSalesTeams" component={OperationsAllSalesTeamsScreen} />
          <Stack.Screen name="OperationsAllLeadActivities" component={OperationsAllLeadActivitiesScreen} />
          <Stack.Screen name="OperationsHRReportDetails" component={OperationsHRReportDetailsScreen} />
          <Stack.Screen name="OperationsProfile" component={OperationsProfileScreen} />
          <Stack.Screen name="OperationsNotifications" component={OperationsNotificationScreen} />
          <Stack.Screen name="OperationsVenture" component={OperationsVentureScreen} />
          <Stack.Screen name="OperationManageEmployee" component={OperationManageEmployeeScreen} />
          <Stack.Screen name="OperationsEmployees" component={OperationManageEmployeeScreen} />
          <Stack.Screen name="OperationsEmployeeManagement" component={OperationManageEmployeeScreen} />
          <Stack.Screen name="OperationAllBooking" component={OperationAllBookingScreen} />
          <Stack.Screen name="OperationsBookings" component={OperationAllBookingScreen} />
          <Stack.Screen name="OperationsBookingManagement" component={OperationAllBookingScreen} />
          <Stack.Screen name="OperationSiteVisitRequests" component={OperationSiteVisitRequestsScreen} />
          <Stack.Screen name="OperationsVisits" component={OperationSiteVisitRequestsScreen} />
          <Stack.Screen name="OperationsSiteVisits" component={OperationSiteVisitRequestsScreen} />
          <Stack.Screen name="SiteVisitRequests" component={OperationSiteVisitRequestsScreen} />

          {/* Admin route aliases: Admin = Operations Head module */}
          <Stack.Screen name="AdminDashboard" component={OperationsDashboardScreen} />
          <Stack.Screen name="Admin" component={OperationsDashboardScreen} />
          <Stack.Screen name="VentureManagement" component={OperationsVentureScreen} />
          <Stack.Screen name="ManageLayouts" component={OperationsVentureScreen} />
          <Stack.Screen name="ManageEmployees" component={OperationManageEmployeeScreen} />
          <Stack.Screen name="AllBookings" component={OperationAllBookingScreen} />
          <Stack.Screen name="PaymentVerification" component={OperationsFinanceMonitorScreen} />
          <Stack.Screen name="AdminProfile" component={OperationsProfileScreen} />
          <Stack.Screen name="OperationsIssues" component={OperationsApprovalsScreen} />
          <Stack.Screen name="OperationIssues" component={OperationsApprovalsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}
