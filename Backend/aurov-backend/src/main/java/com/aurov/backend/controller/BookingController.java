package com.aurov.backend.controller;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import com.aurov.backend.response.ApiResponse;
import com.aurov.backend.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/bookings") @RequiredArgsConstructor
public class BookingController {
    private final BookingService service;
    @GetMapping public ResponseEntity<ApiResponse<List<BookingResponseDTO>>> all(){return ResponseEntity.ok(ApiResponse.success("Booking list", service.getAll()));}
    @GetMapping("/{id}") public ResponseEntity<ApiResponse<BookingResponseDTO>> one(@PathVariable Long id){return ResponseEntity.ok(ApiResponse.success("Booking details", service.getById(id)));}
    @PostMapping public ResponseEntity<ApiResponse<BookingResponseDTO>> create(@Valid @RequestBody BookingRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Booking created", service.create(request)));}
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<BookingResponseDTO>> update(@PathVariable Long id,@Valid @RequestBody BookingRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Booking updated", service.update(id,request)));}
    @DeleteMapping("/{id}") public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id){service.delete(id); return ResponseEntity.ok(ApiResponse.success("Booking deleted", null));}
    @GetMapping("/customer/{customerId}") public ResponseEntity<ApiResponse<List<BookingResponseDTO>>> byCustomer(@PathVariable Long customerId){return ResponseEntity.ok(ApiResponse.success("Customer bookings", service.getByCustomerId(customerId)));}
    @PutMapping("/{id}/status") public ResponseEntity<ApiResponse<BookingResponseDTO>> status(@PathVariable Long id,@RequestParam BookingStatus status){return ResponseEntity.ok(ApiResponse.success("Booking status updated", service.updateStatus(id,status)));}
}
