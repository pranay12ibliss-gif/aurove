package com.aurov.backend.service;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import java.util.List;

public interface DocumentUploadService {
    DocumentUploadResponseDTO create(DocumentUploadRequestDTO request);
    DocumentUploadResponseDTO update(Long id, DocumentUploadRequestDTO request);
    DocumentUploadResponseDTO updatePermissions(Long id, DocumentUploadRequestDTO request);
    void delete(Long id);
    DocumentUploadResponseDTO getById(Long id);
    List<DocumentUploadResponseDTO> getAll();
    List<DocumentUploadResponseDTO> getByBookingId(Long bookingId);
    List<DocumentUploadResponseDTO> getByCustomerId(Long customerId);
}
