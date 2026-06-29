package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class ProjectResponseDTO {
    private Long id;
    private String name;
    private String description;
    private String location;
    private String address;
    private ProjectType projectType;
    private String layoutImageUrl;
    private ProjectStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
