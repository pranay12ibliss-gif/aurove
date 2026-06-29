package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class RazorpayOrderResponseDTO {
    private String orderId;
    private Long amount;
    private String currency;
    private String key;
}
