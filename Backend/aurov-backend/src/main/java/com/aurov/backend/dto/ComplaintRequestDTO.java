package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class ComplaintRequestDTO {
    private Long raisedById;
    private Long assignedToManagerId;
    @NotBlank private String title;
    private String description;
    private String roleSource;
    private ComplaintStatus status;
    private Boolean adminVisible;
    private Boolean managerVisible;
}
