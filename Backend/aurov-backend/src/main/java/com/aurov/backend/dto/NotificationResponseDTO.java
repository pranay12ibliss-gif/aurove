package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class NotificationResponseDTO {
    private Long id;
    private Long userId;
    private String title;
    private String message;
    private NotificationType type;
    private boolean readStatus;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
