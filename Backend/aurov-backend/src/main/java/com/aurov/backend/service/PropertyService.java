package com.aurov.backend.service;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import java.util.List;

public interface PropertyService {
    PropertyResponseDTO create(PropertyRequestDTO request);
    PropertyResponseDTO update(Long id, PropertyRequestDTO request);
    void delete(Long id);
    PropertyResponseDTO getById(Long id);
    List<PropertyResponseDTO> getAll();
    List<PropertyResponseDTO> getByProjectId(Long projectId);
}
