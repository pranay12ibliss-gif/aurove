package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class UserRequestDTO {
    @NotBlank private String name;
    @Email @NotBlank private String email;
    private String phone;
    @NotBlank private String password;
    @NotNull private Role role;
    private Boolean active;
}
