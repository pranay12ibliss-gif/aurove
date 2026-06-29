package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class SiteVisitResponseDTO {
    private Long id;
    private Long customerId;
    private String customerName;
    private Long projectId;
    private String projectName;
    private Long propertyId;
    private String unitNumber;
    private LocalDate visitDate;
    private LocalTime visitTime;
    private SiteVisitStatus status;
    private String remarks;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
