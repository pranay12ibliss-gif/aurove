package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class SiteVisitRequestDTO {
    @NotNull private Long customerId;
    @NotNull private Long projectId;
    private Long propertyId;
    @NotNull private LocalDate visitDate;
    @NotNull private LocalTime visitTime;
    private SiteVisitStatus status;
    private String remarks;
}
