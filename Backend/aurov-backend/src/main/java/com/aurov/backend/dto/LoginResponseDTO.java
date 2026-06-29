package com.aurov.backend.dto;

import com.aurov.backend.entity.Role;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LoginResponseDTO {
    private String token;
    private Long userId;
    private Long customerId;
    private Long employeeId;
    private String employeeCode;
    private String name;
    private String email;
    private String phone;
    private Role role;
}
