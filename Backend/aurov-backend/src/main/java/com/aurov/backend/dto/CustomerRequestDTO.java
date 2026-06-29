package com.aurov.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CustomerRequestDTO {
    @NotBlank
    private String name;

    @Email
    private String email;

    private String phone;
    private String address;
    private Long userId;
    private String password;

    private String alternatePhone;
    private String dob;
    private String gender;
    private String occupation;
    private String city;
    private String state;
    private String pincode;
    private String idProof;
    private String emergencyContact;
    private String avatar;
}
