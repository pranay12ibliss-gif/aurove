package com.aurov.backend.service;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import java.util.List;

public interface UserService {
    UserResponseDTO create(UserRequestDTO request);
    UserResponseDTO update(Long id, UserRequestDTO request);
    void delete(Long id);
    UserResponseDTO getById(Long id);
    List<UserResponseDTO> getAll();
}
