package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class EmployeeRequestDTO {
    private String employeeCode;
    @NotBlank private String name;
    @Email @NotBlank private String email;
    private String phone;
    @NotNull private Role role;
    private String department;
    private Long managerId;
    private Boolean active;
    private Long createdBy;
}
