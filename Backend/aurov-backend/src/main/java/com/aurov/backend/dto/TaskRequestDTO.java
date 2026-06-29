package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class TaskRequestDTO {
    @NotBlank private String title;
    private String description;
    private Long assignedToId;
    private Long assignedById;
    private TaskStatus status;
    private TaskPriority priority;
    private LocalDate dueDate;
}
