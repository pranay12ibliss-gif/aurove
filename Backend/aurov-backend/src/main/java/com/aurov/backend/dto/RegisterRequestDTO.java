package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class RegisterRequestDTO {
    @NotBlank private String name;
    @Email @NotBlank private String email;
    private String phone;
    @NotBlank private String password;
    private String address;
}
