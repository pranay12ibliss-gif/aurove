package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class EmployeeResponseDTO {
    private Long id;
    private String employeeCode;
    private String name;
    private String email;
    private String phone;
    private Role role;
    private String department;
    private Long managerId;
    private boolean active;
    private Long createdBy;
    private Long userId;
    private String temporaryPassword;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
