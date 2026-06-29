package com.aurov.backend.controller;

import com.aurov.backend.dto.*;
import com.aurov.backend.response.ApiResponse;
import com.aurov.backend.service.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/payments") @RequiredArgsConstructor
public class PaymentController {
    private final PaymentService service;
    @PostMapping("/create-order") public ResponseEntity<ApiResponse<RazorpayOrderResponseDTO>> createOrder(@Valid @RequestBody PaymentRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Razorpay order created", service.createOrder(request)));}
    @PostMapping("/verify") public ResponseEntity<ApiResponse<PaymentResponseDTO>> verify(@Valid @RequestBody PaymentVerifyDTO request){return ResponseEntity.ok(ApiResponse.success("Payment verified", service.verifyPayment(request)));}
    @GetMapping("/history") public ResponseEntity<ApiResponse<List<PaymentResponseDTO>>> history(){return ResponseEntity.ok(ApiResponse.success("Payment history", service.getAll()));}
    @GetMapping("/customer/{customerId}") public ResponseEntity<ApiResponse<List<PaymentResponseDTO>>> byCustomer(@PathVariable Long customerId){return ResponseEntity.ok(ApiResponse.success("Customer payments", service.getByCustomerId(customerId)));}
    @GetMapping("/booking/{bookingId}") public ResponseEntity<ApiResponse<List<PaymentResponseDTO>>> byBooking(@PathVariable Long bookingId){return ResponseEntity.ok(ApiResponse.success("Booking payments", service.getByBookingId(bookingId)));}
    @GetMapping public ResponseEntity<ApiResponse<List<PaymentResponseDTO>>> all(){return ResponseEntity.ok(ApiResponse.success("Payment list", service.getAll()));}
    @GetMapping("/{id}") public ResponseEntity<ApiResponse<PaymentResponseDTO>> one(@PathVariable Long id){return ResponseEntity.ok(ApiResponse.success("Payment details", service.getById(id)));}
    @PostMapping public ResponseEntity<ApiResponse<PaymentResponseDTO>> create(@Valid @RequestBody PaymentRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Payment created", service.create(request)));}
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<PaymentResponseDTO>> update(@PathVariable Long id,@Valid @RequestBody PaymentRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Payment updated", service.update(id,request)));}
    @DeleteMapping("/{id}") public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id){service.delete(id); return ResponseEntity.ok(ApiResponse.success("Payment deleted", null));}
}
