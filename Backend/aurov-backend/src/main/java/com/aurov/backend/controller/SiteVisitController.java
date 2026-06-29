package com.aurov.backend.controller;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import com.aurov.backend.response.ApiResponse;
import com.aurov.backend.service.SiteVisitService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/site-visits") @RequiredArgsConstructor
public class SiteVisitController {
    private final SiteVisitService service;
    @GetMapping public ResponseEntity<ApiResponse<List<SiteVisitResponseDTO>>> all(){return ResponseEntity.ok(ApiResponse.success("SiteVisit list", service.getAll()));}
    @GetMapping("/{id}") public ResponseEntity<ApiResponse<SiteVisitResponseDTO>> one(@PathVariable Long id){return ResponseEntity.ok(ApiResponse.success("SiteVisit details", service.getById(id)));}
    @PostMapping public ResponseEntity<ApiResponse<SiteVisitResponseDTO>> create(@Valid @RequestBody SiteVisitRequestDTO request){return ResponseEntity.ok(ApiResponse.success("SiteVisit created", service.create(request)));}
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<SiteVisitResponseDTO>> update(@PathVariable Long id,@Valid @RequestBody SiteVisitRequestDTO request){return ResponseEntity.ok(ApiResponse.success("SiteVisit updated", service.update(id,request)));}
    @DeleteMapping("/{id}") public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id){service.delete(id); return ResponseEntity.ok(ApiResponse.success("SiteVisit deleted", null));}
    @GetMapping("/customer/{customerId}") public ResponseEntity<ApiResponse<List<SiteVisitResponseDTO>>> byCustomer(@PathVariable Long customerId){return ResponseEntity.ok(ApiResponse.success("Customer site visits", service.getByCustomerId(customerId)));}
    @PutMapping("/{id}/status") public ResponseEntity<ApiResponse<SiteVisitResponseDTO>> status(@PathVariable Long id,@RequestParam SiteVisitStatus status){return ResponseEntity.ok(ApiResponse.success("Site visit status updated", service.updateStatus(id,status)));}
}
