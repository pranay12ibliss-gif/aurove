package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class DocumentUploadResponseDTO {
    private Long id;
    private Long bookingId;
    private Long customerId;
    private String fileName;
    private String fileUrl;
    private String fileType;
    private Long uploadedById;
    private boolean visibleToCustomer;
    private boolean allowView;
    private boolean allowDownload;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
