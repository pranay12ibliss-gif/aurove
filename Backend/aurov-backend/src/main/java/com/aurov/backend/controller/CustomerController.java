package com.aurov.backend.controller;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import com.aurov.backend.response.ApiResponse;
import com.aurov.backend.service.CustomerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/customers") @RequiredArgsConstructor
public class CustomerController {
    private final CustomerService service;
    @GetMapping public ResponseEntity<ApiResponse<List<CustomerResponseDTO>>> all(){return ResponseEntity.ok(ApiResponse.success("Customer list", service.getAll()));}
    @GetMapping("/{id}") public ResponseEntity<ApiResponse<CustomerResponseDTO>> one(@PathVariable Long id){return ResponseEntity.ok(ApiResponse.success("Customer details", service.getById(id)));}
    @PostMapping public ResponseEntity<ApiResponse<CustomerResponseDTO>> create(@Valid @RequestBody CustomerRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Customer created", service.create(request)));}
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<CustomerResponseDTO>> update(@PathVariable Long id,@Valid @RequestBody CustomerRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Customer updated", service.update(id,request)));}
    @DeleteMapping("/{id}") public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id){service.delete(id); return ResponseEntity.ok(ApiResponse.success("Customer deleted", null));}
}
