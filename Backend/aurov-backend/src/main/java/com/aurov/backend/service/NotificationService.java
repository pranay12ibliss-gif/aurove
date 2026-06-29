package com.aurov.backend.service;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import java.util.List;

public interface NotificationService {
    NotificationResponseDTO create(NotificationRequestDTO request);
    NotificationResponseDTO markRead(Long id);
    void delete(Long id);
    NotificationResponseDTO getById(Long id);
    List<NotificationResponseDTO> getAll();
    List<NotificationResponseDTO> getByUserId(Long userId);
}
