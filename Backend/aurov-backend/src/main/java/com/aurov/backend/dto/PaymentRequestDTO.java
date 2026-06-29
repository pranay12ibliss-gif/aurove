package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class PaymentRequestDTO {
    private Long bookingId;
    @NotNull private Long customerId;
    @Positive private BigDecimal amount;
    private String currency;
    private PaymentStatus status;
    private PaymentMode paymentMode;
    private String razorpayOrderId;
    private String razorpayPaymentId;
    private String razorpaySignature;
    private String customerName;
    private String customerEmail;
    private String customerPhone;
}
