package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class PropertyRequestDTO {
    @NotNull private Long projectId;
    @NotNull private PropertyType propertyType;
    @NotBlank private String unitNumber;
    private String area;
    private String facing;
    @PositiveOrZero private BigDecimal price;
    private PropertyStatus status;
    private String floorNumber;
    private String blockName;
    private Double layoutX;
    private Double layoutY;
    private Double layoutWidth;
    private Double layoutHeight;
    private String images;
}
