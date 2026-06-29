package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class PropertyResponseDTO {
    private Long id;
    private Long projectId;
    private String projectName;
    private PropertyType propertyType;
    private String unitNumber;
    private String area;
    private String facing;
    private BigDecimal price;
    private PropertyStatus status;
    private String floorNumber;
    private String blockName;
    private Double layoutX;
    private Double layoutY;
    private Double layoutWidth;
    private Double layoutHeight;
    private String images;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
