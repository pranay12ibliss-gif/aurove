package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class ApiErrorDTO {
    private boolean success;
    private String message;
    private Object data;
    private LocalDateTime timestamp;
}
