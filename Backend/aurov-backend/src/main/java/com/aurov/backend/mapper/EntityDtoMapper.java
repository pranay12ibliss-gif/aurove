package com.aurov.backend.mapper;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import org.springframework.stereotype.Component;

@Component
public class EntityDtoMapper {
    public UserResponseDTO toUser(User e) {
        if (e == null) return null;
        return UserResponseDTO.builder().id(e.getId()).name(e.getName()).email(e.getEmail()).phone(e.getPhone()).role(e.getRole()).active(e.isActive()).createdAt(e.getCreatedAt()).updatedAt(e.getUpdatedAt()).build();
    }
    public EmployeeResponseDTO toEmployee(Employee e) {
        if (e == null) return null;
        return EmployeeResponseDTO.builder().id(e.getId()).employeeCode(e.getEmployeeCode()).name(e.getName()).email(e.getEmail()).phone(e.getPhone()).role(e.getRole()).department(e.getDepartment()).managerId(e.getManagerId()).active(e.isActive()).createdBy(e.getCreatedBy()).userId(e.getUser()!=null?e.getUser().getId():null).temporaryPassword(e.getPasswordRawForEmailOnly()).createdAt(e.getCreatedAt()).updatedAt(e.getUpdatedAt()).build();
    }
    public CustomerResponseDTO toCustomer(Customer e) {
        if (e == null) return null;
        return CustomerResponseDTO.builder()
                .id(e.getId())
                .name(e.getName())
                .email(e.getEmail())
                .phone(e.getPhone())
                .address(e.getAddress())
                .userId(e.getUser()!=null?e.getUser().getId():null)
                .alternatePhone(e.getAlternatePhone())
                .dob(e.getDob())
                .gender(e.getGender())
                .occupation(e.getOccupation())
                .city(e.getCity())
                .state(e.getState())
                .pincode(e.getPincode())
                .idProof(e.getIdProof())
                .emergencyContact(e.getEmergencyContact())
                .avatar(e.getAvatar())
                .createdAt(e.getCreatedAt())
                .updatedAt(e.getUpdatedAt())
                .build();
    }
    public ProjectResponseDTO toProject(Project e) {
        if (e == null) return null;
        return ProjectResponseDTO.builder().id(e.getId()).name(e.getName()).description(e.getDescription()).location(e.getLocation()).address(e.getAddress()).projectType(e.getProjectType()).layoutImageUrl(e.getLayoutImageUrl()).status(e.getStatus()).createdAt(e.getCreatedAt()).updatedAt(e.getUpdatedAt()).build();
    }
    public PropertyResponseDTO toProperty(Property e) {
        if (e == null) return null;
        return PropertyResponseDTO.builder().id(e.getId()).projectId(e.getProject()!=null?e.getProject().getId():null).projectName(e.getProject()!=null?e.getProject().getName():null).propertyType(e.getPropertyType()).unitNumber(e.getUnitNumber()).area(e.getArea()).facing(e.getFacing()).price(e.getPrice()).status(e.getStatus()).floorNumber(e.getFloorNumber()).blockName(e.getBlockName()).layoutX(e.getLayoutX()).layoutY(e.getLayoutY()).layoutWidth(e.getLayoutWidth()).layoutHeight(e.getLayoutHeight()).images(e.getImages()).createdAt(e.getCreatedAt()).updatedAt(e.getUpdatedAt()).build();
    }
    public BookingResponseDTO toBooking(Booking e) {
        if (e == null) return null;
        Customer c=e.getCustomer(); Property p=e.getProperty(); Project pr=e.getProject();
        return BookingResponseDTO.builder().id(e.getId()).bookingNumber(e.getBookingNumber()).customerId(c!=null?c.getId():null).customerName(c!=null?c.getName():null).customerEmail(c!=null?c.getEmail():null).customerPhone(c!=null?c.getPhone():null).propertyId(p!=null?p.getId():null).unitNumber(p!=null?p.getUnitNumber():null).projectId(pr!=null?pr.getId():null).projectName(pr!=null?pr.getName():null).bookingAmount(e.getBookingAmount()).paymentMode(e.getPaymentMode()).remarks(e.getRemarks()).status(e.getStatus()).bookingDate(e.getBookingDate()).createdAt(e.getCreatedAt()).updatedAt(e.getUpdatedAt()).build();
    }
    public PaymentResponseDTO toPayment(Payment e) {
        if (e == null) return null;
        return PaymentResponseDTO.builder().id(e.getId()).bookingId(e.getBooking()!=null?e.getBooking().getId():null).customerId(e.getCustomer()!=null?e.getCustomer().getId():null).amount(e.getAmount()).currency(e.getCurrency()).status(e.getStatus()).paymentMode(e.getPaymentMode()).razorpayOrderId(e.getRazorpayOrderId()).razorpayPaymentId(e.getRazorpayPaymentId()).customerName(e.getCustomerName()).customerEmail(e.getCustomerEmail()).customerPhone(e.getCustomerPhone()).createdAt(e.getCreatedAt()).updatedAt(e.getUpdatedAt()).build();
    }
    public TaskResponseDTO toTask(Task e) {
        if (e == null) return null;
        return TaskResponseDTO.builder().id(e.getId()).title(e.getTitle()).description(e.getDescription()).assignedToId(e.getAssignedTo()!=null?e.getAssignedTo().getId():null).assignedToName(e.getAssignedTo()!=null?e.getAssignedTo().getName():null).assignedById(e.getAssignedBy()!=null?e.getAssignedBy().getId():null).assignedByName(e.getAssignedBy()!=null?e.getAssignedBy().getName():null).status(e.getStatus()).priority(e.getPriority()).dueDate(e.getDueDate()).createdAt(e.getCreatedAt()).updatedAt(e.getUpdatedAt()).build();
    }
    public NotificationResponseDTO toNotification(Notification e) {
        if (e == null) return null;
        return NotificationResponseDTO.builder().id(e.getId()).userId(e.getUser()!=null?e.getUser().getId():null).title(e.getTitle()).message(e.getMessage()).type(e.getType()).readStatus(e.isReadStatus()).createdAt(e.getCreatedAt()).updatedAt(e.getUpdatedAt()).build();
    }
    public SiteVisitResponseDTO toSiteVisit(SiteVisit e) {
        if (e == null) return null;
        return SiteVisitResponseDTO.builder().id(e.getId()).customerId(e.getCustomer()!=null?e.getCustomer().getId():null).customerName(e.getCustomer()!=null?e.getCustomer().getName():null).projectId(e.getProject()!=null?e.getProject().getId():null).projectName(e.getProject()!=null?e.getProject().getName():null).propertyId(e.getProperty()!=null?e.getProperty().getId():null).unitNumber(e.getProperty()!=null?e.getProperty().getUnitNumber():null).visitDate(e.getVisitDate()).visitTime(e.getVisitTime()).status(e.getStatus()).remarks(e.getRemarks()).createdAt(e.getCreatedAt()).updatedAt(e.getUpdatedAt()).build();
    }
    public ComplaintResponseDTO toComplaint(Complaint e) {
        if (e == null) return null;
        return ComplaintResponseDTO.builder().id(e.getId()).raisedById(e.getRaisedBy()!=null?e.getRaisedBy().getId():null).raisedByName(e.getRaisedBy()!=null?e.getRaisedBy().getName():null).assignedToManagerId(e.getAssignedToManager()!=null?e.getAssignedToManager().getId():null).assignedToManagerName(e.getAssignedToManager()!=null?e.getAssignedToManager().getName():null).title(e.getTitle()).description(e.getDescription()).roleSource(e.getRoleSource()).status(e.getStatus()).adminVisible(e.isAdminVisible()).managerVisible(e.isManagerVisible()).createdAt(e.getCreatedAt()).updatedAt(e.getUpdatedAt()).build();
    }
    public DocumentUploadResponseDTO toDocument(DocumentUpload e) {
        if (e == null) return null;
        return DocumentUploadResponseDTO.builder().id(e.getId()).bookingId(e.getBooking()!=null?e.getBooking().getId():null).customerId(e.getCustomer()!=null?e.getCustomer().getId():null).fileName(e.getFileName()).fileUrl(e.getFileUrl()).fileType(e.getFileType()).uploadedById(e.getUploadedBy()!=null?e.getUploadedBy().getId():null).visibleToCustomer(e.isVisibleToCustomer()).allowView(e.isAllowView()).allowDownload(e.isAllowDownload()).createdAt(e.getCreatedAt()).updatedAt(e.getUpdatedAt()).build();
    }
}
