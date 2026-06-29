package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class ComplaintResponseDTO {
    private Long id;
    private Long raisedById;
    private String raisedByName;
    private Long assignedToManagerId;
    private String assignedToManagerName;
    private String title;
    private String description;
    private String roleSource;
    private ComplaintStatus status;
    private boolean adminVisible;
    private boolean managerVisible;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
