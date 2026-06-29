package com.aurov.backend.service;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import java.util.List;

public interface TaskService {
    TaskResponseDTO create(TaskRequestDTO request);
    TaskResponseDTO update(Long id, TaskRequestDTO request);
    TaskResponseDTO updateStatus(Long id, TaskStatus status);
    void delete(Long id);
    TaskResponseDTO getById(Long id);
    List<TaskResponseDTO> getAll();
    List<TaskResponseDTO> getByAssignedToId(Long userId);
}
