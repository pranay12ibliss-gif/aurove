package com.aurov.backend.service;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import java.util.List;

public interface ProjectService {
    ProjectResponseDTO create(ProjectRequestDTO request);
    ProjectResponseDTO update(Long id, ProjectRequestDTO request);
    void delete(Long id);
    ProjectResponseDTO getById(Long id);
    List<ProjectResponseDTO> getAll();
}
