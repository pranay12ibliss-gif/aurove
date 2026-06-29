package com.aurov.backend.dto;

import lombok.*;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CustomerResponseDTO {
    private Long id;
    private String name;
    private String email;
    private String phone;
    private String address;
    private Long userId;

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

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
