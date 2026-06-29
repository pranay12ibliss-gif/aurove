package com.aurov.backend.service;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import java.util.List;

public interface ComplaintService {
    ComplaintResponseDTO create(ComplaintRequestDTO request);
    ComplaintResponseDTO update(Long id, ComplaintRequestDTO request);
    ComplaintResponseDTO updateStatus(Long id, ComplaintStatus status);
    void delete(Long id);
    ComplaintResponseDTO getById(Long id);
    List<ComplaintResponseDTO> getAll();
    List<ComplaintResponseDTO> getAdminVisible();
    List<ComplaintResponseDTO> getManagerVisible(Long managerId);
    List<ComplaintResponseDTO> getUserComplaints(Long userId);
}
