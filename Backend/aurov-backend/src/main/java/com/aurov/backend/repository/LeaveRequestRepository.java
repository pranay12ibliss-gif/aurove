package com.aurov.backend.repository;

import com.aurov.backend.entity.LeaveRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LeaveRequestRepository extends JpaRepository<LeaveRequest, Long> {
    List<LeaveRequest> findByAdminVisibleTrueOrderByCreatedAtDesc();
    List<LeaveRequest> findByHrVisibleTrueOrderByCreatedAtDesc();
    List<LeaveRequest> findByAssignedToManagerIdAndManagerVisibleTrueOrderByCreatedAtDesc(Long managerId);
    List<LeaveRequest> findByRequestedByIdOrderByCreatedAtDesc(Long userId);
}
