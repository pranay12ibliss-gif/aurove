package com.aurov.backend.controller;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import com.aurov.backend.response.ApiResponse;
import com.aurov.backend.service.DocumentUploadService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/documents") @RequiredArgsConstructor
public class DocumentUploadController {
    private final DocumentUploadService service;
    @GetMapping public ResponseEntity<ApiResponse<List<DocumentUploadResponseDTO>>> all(){return ResponseEntity.ok(ApiResponse.success("DocumentUpload list", service.getAll()));}
    @GetMapping("/{id}") public ResponseEntity<ApiResponse<DocumentUploadResponseDTO>> one(@PathVariable Long id){return ResponseEntity.ok(ApiResponse.success("DocumentUpload details", service.getById(id)));}
    @PostMapping public ResponseEntity<ApiResponse<DocumentUploadResponseDTO>> create(@Valid @RequestBody DocumentUploadRequestDTO request){return ResponseEntity.ok(ApiResponse.success("DocumentUpload created", service.create(request)));}
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<DocumentUploadResponseDTO>> update(@PathVariable Long id,@Valid @RequestBody DocumentUploadRequestDTO request){return ResponseEntity.ok(ApiResponse.success("DocumentUpload updated", service.update(id,request)));}
    @DeleteMapping("/{id}") public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id){service.delete(id); return ResponseEntity.ok(ApiResponse.success("DocumentUpload deleted", null));}
    @GetMapping("/booking/{bookingId}") public ResponseEntity<ApiResponse<List<DocumentUploadResponseDTO>>> byBooking(@PathVariable Long bookingId){return ResponseEntity.ok(ApiResponse.success("Booking documents", service.getByBookingId(bookingId)));}
    @GetMapping("/customer/{customerId}") public ResponseEntity<ApiResponse<List<DocumentUploadResponseDTO>>> byCustomer(@PathVariable Long customerId){return ResponseEntity.ok(ApiResponse.success("Customer documents", service.getByCustomerId(customerId)));}
    @PutMapping("/{id}/permissions") public ResponseEntity<ApiResponse<DocumentUploadResponseDTO>> permissions(@PathVariable Long id,@RequestBody DocumentUploadRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Document permissions updated", service.updatePermissions(id,request)));}
}
