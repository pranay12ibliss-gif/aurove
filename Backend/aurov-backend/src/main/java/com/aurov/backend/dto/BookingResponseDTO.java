package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class BookingResponseDTO {
    private Long id;
    private String bookingNumber;
    private Long customerId;
    private String customerName;
    private String customerEmail;
    private String customerPhone;
    private Long propertyId;
    private String unitNumber;
    private Long projectId;
    private String projectName;
    private BigDecimal bookingAmount;
    private PaymentMode paymentMode;
    private String remarks;
    private BookingStatus status;
    private LocalDateTime bookingDate;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
