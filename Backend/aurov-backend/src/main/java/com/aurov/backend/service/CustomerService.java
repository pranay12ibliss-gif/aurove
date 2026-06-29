package com.aurov.backend.service;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import java.util.List;

public interface CustomerService {
    CustomerResponseDTO create(CustomerRequestDTO request);
    CustomerResponseDTO update(Long id, CustomerRequestDTO request);
    void delete(Long id);
    CustomerResponseDTO getById(Long id);
    List<CustomerResponseDTO> getAll();
}
