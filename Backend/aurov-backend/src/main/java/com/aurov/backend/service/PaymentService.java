package com.aurov.backend.service;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import java.util.List;

public interface PaymentService {
    RazorpayOrderResponseDTO createOrder(PaymentRequestDTO request);
    PaymentResponseDTO verifyPayment(PaymentVerifyDTO request);
    PaymentResponseDTO create(PaymentRequestDTO request);
    PaymentResponseDTO update(Long id, PaymentRequestDTO request);
    void delete(Long id);
    PaymentResponseDTO getById(Long id);
    List<PaymentResponseDTO> getAll();
    List<PaymentResponseDTO> getByCustomerId(Long customerId);
    List<PaymentResponseDTO> getByBookingId(Long bookingId);
}
