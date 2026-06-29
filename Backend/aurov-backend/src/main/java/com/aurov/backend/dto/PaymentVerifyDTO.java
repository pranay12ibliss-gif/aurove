package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class PaymentVerifyDTO {
    @NotBlank private String razorpay_order_id;
    @NotBlank private String razorpay_payment_id;
    @NotBlank private String razorpay_signature;
}
