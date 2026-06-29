package com.aurov.backend.service;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import java.util.List;

public interface EmployeeService {
    EmployeeResponseDTO create(EmployeeRequestDTO request);
    EmployeeResponseDTO update(Long id, EmployeeRequestDTO request);
    void delete(Long id);
    EmployeeResponseDTO getById(Long id);
    List<EmployeeResponseDTO> getAll();
    List<EmployeeResponseDTO> getByRole(Role role);
    List<EmployeeResponseDTO> getByManagerId(Long managerId);
}
