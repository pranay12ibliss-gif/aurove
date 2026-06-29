package com.aurov.backend.service;

import com.aurov.backend.dto.LeaveRequestDTO;
import com.aurov.backend.dto.LeaveResponseDTO;
import com.aurov.backend.entity.LeaveStatus;

import java.util.List;

public interface LeaveRequestService {
    LeaveResponseDTO create(LeaveRequestDTO request);
    LeaveResponseDTO update(Long id, LeaveRequestDTO request);
    LeaveResponseDTO updateStatus(Long id, LeaveStatus status, String remarks);
    void delete(Long id);
    LeaveResponseDTO getById(Long id);
    List<LeaveResponseDTO> getAll();
    List<LeaveResponseDTO> getAdminVisible();
    List<LeaveResponseDTO> getHrVisible();
    List<LeaveResponseDTO> getManagerVisible(Long managerId);
    List<LeaveResponseDTO> getUserLeaves(Long userId);
}
