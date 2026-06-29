package com.aurov.backend.repository;

import com.aurov.backend.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface DocumentUploadRepository extends JpaRepository<DocumentUpload, Long> {
    List<DocumentUpload> findByBookingId(Long bookingId);
    List<DocumentUpload> findByCustomerId(Long customerId);
}
