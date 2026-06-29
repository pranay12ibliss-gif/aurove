package com.aurov.backend.service;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import java.util.List;

public interface BookingService {
    BookingResponseDTO create(BookingRequestDTO request);
    BookingResponseDTO update(Long id, BookingRequestDTO request);
    BookingResponseDTO updateStatus(Long id, BookingStatus status);
    void delete(Long id);
    BookingResponseDTO getById(Long id);
    List<BookingResponseDTO> getAll();
    List<BookingResponseDTO> getByCustomerId(Long customerId);
}
