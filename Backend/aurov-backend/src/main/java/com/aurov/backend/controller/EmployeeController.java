package com.aurov.backend.controller;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import com.aurov.backend.response.ApiResponse;
import com.aurov.backend.service.EmployeeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/employees") @RequiredArgsConstructor
public class EmployeeController {
    private final EmployeeService service;
    @GetMapping public ResponseEntity<ApiResponse<List<EmployeeResponseDTO>>> all(){return ResponseEntity.ok(ApiResponse.success("Employee list", service.getAll()));}
    @GetMapping("/{id}") public ResponseEntity<ApiResponse<EmployeeResponseDTO>> one(@PathVariable Long id){return ResponseEntity.ok(ApiResponse.success("Employee details", service.getById(id)));}
    @PostMapping public ResponseEntity<ApiResponse<EmployeeResponseDTO>> create(@Valid @RequestBody EmployeeRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Employee created", service.create(request)));}
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<EmployeeResponseDTO>> update(@PathVariable Long id,@Valid @RequestBody EmployeeRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Employee updated", service.update(id,request)));}
    @DeleteMapping("/{id}") public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id){service.delete(id); return ResponseEntity.ok(ApiResponse.success("Employee deleted", null));}
    @GetMapping("/role/{role}") public ResponseEntity<ApiResponse<List<EmployeeResponseDTO>>> byRole(@PathVariable Role role){return ResponseEntity.ok(ApiResponse.success("Employees by role", service.getByRole(role)));}
    @GetMapping("/manager/{managerId}") public ResponseEntity<ApiResponse<List<EmployeeResponseDTO>>> byManager(@PathVariable Long managerId){return ResponseEntity.ok(ApiResponse.success("Employees by manager", service.getByManagerId(managerId)));}
}
