package com.aurov.backend.controller;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import com.aurov.backend.response.ApiResponse;
import com.aurov.backend.service.ComplaintService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/complaints") @RequiredArgsConstructor
public class ComplaintController {
    private final ComplaintService service;
    @GetMapping public ResponseEntity<ApiResponse<List<ComplaintResponseDTO>>> all(){return ResponseEntity.ok(ApiResponse.success("Complaint list", service.getAll()));}
    @GetMapping("/{id}") public ResponseEntity<ApiResponse<ComplaintResponseDTO>> one(@PathVariable Long id){return ResponseEntity.ok(ApiResponse.success("Complaint details", service.getById(id)));}
    @PostMapping public ResponseEntity<ApiResponse<ComplaintResponseDTO>> create(@Valid @RequestBody ComplaintRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Complaint created", service.create(request)));}
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<ComplaintResponseDTO>> update(@PathVariable Long id,@Valid @RequestBody ComplaintRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Complaint updated", service.update(id,request)));}
    @DeleteMapping("/{id}") public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id){service.delete(id); return ResponseEntity.ok(ApiResponse.success("Complaint deleted", null));}
    @GetMapping("/admin") public ResponseEntity<ApiResponse<List<ComplaintResponseDTO>>> admin(){return ResponseEntity.ok(ApiResponse.success("Admin complaints", service.getAdminVisible()));}
    @GetMapping("/manager/{managerId}") public ResponseEntity<ApiResponse<List<ComplaintResponseDTO>>> manager(@PathVariable Long managerId){return ResponseEntity.ok(ApiResponse.success("Manager complaints", service.getManagerVisible(managerId)));}
    @GetMapping("/user/{userId}") public ResponseEntity<ApiResponse<List<ComplaintResponseDTO>>> user(@PathVariable Long userId){return ResponseEntity.ok(ApiResponse.success("User complaints", service.getUserComplaints(userId)));}
    @PutMapping("/{id}/status") public ResponseEntity<ApiResponse<ComplaintResponseDTO>> status(@PathVariable Long id,@RequestParam ComplaintStatus status){return ResponseEntity.ok(ApiResponse.success("Complaint status updated", service.updateStatus(id,status)));}
}
