package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class PaymentResponseDTO {
    private Long id;
    private Long bookingId;
    private Long customerId;
    private BigDecimal amount;
    private String currency;
    private PaymentStatus status;
    private PaymentMode paymentMode;
    private String razorpayOrderId;
    private String razorpayPaymentId;
    private String customerName;
    private String customerEmail;
    private String customerPhone;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
