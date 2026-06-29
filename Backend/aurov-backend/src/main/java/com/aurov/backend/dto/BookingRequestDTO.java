package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class BookingRequestDTO {
    @NotNull private Long customerId;
    @NotNull private Long propertyId;
    @NotNull private Long projectId;
    @Positive private BigDecimal bookingAmount;
    private PaymentMode paymentMode;
    private String remarks;
    private BookingStatus status;
}
