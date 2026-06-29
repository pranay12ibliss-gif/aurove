package com.aurov.backend.service;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import java.util.List;

public interface SiteVisitService {
    SiteVisitResponseDTO create(SiteVisitRequestDTO request);
    SiteVisitResponseDTO update(Long id, SiteVisitRequestDTO request);
    SiteVisitResponseDTO updateStatus(Long id, SiteVisitStatus status);
    void delete(Long id);
    SiteVisitResponseDTO getById(Long id);
    List<SiteVisitResponseDTO> getAll();
    List<SiteVisitResponseDTO> getByCustomerId(Long customerId);
}
