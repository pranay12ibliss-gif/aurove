package com.aurov.backend.repository;

import com.aurov.backend.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    List<Complaint> findByAdminVisibleTrueOrderByCreatedAtDesc();
    List<Complaint> findByAssignedToManagerIdAndManagerVisibleTrueOrderByCreatedAtDesc(Long managerId);
    List<Complaint> findByRaisedByIdOrderByCreatedAtDesc(Long userId);
}
