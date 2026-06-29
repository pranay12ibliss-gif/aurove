package com.aurov.backend.dto;

import lombok.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.*;
import com.aurov.backend.entity.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class DocumentUploadRequestDTO {
    private Long bookingId;
    private Long customerId;
    @NotBlank private String fileName;
    @NotBlank private String fileUrl;
    private String fileType;
    private Long uploadedById;
    private Boolean visibleToCustomer;
    private Boolean allowView;
    private Boolean allowDownload;
}
