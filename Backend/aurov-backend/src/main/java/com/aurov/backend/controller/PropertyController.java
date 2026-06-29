package com.aurov.backend.controller;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import com.aurov.backend.response.ApiResponse;
import com.aurov.backend.service.PropertyService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/properties") @RequiredArgsConstructor
public class PropertyController {
    private final PropertyService service;
    @GetMapping public ResponseEntity<ApiResponse<List<PropertyResponseDTO>>> all(){return ResponseEntity.ok(ApiResponse.success("Property list", service.getAll()));}
    @GetMapping("/{id}") public ResponseEntity<ApiResponse<PropertyResponseDTO>> one(@PathVariable Long id){return ResponseEntity.ok(ApiResponse.success("Property details", service.getById(id)));}
    @PostMapping public ResponseEntity<ApiResponse<PropertyResponseDTO>> create(@Valid @RequestBody PropertyRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Property created", service.create(request)));}
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<PropertyResponseDTO>> update(@PathVariable Long id,@Valid @RequestBody PropertyRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Property updated", service.update(id,request)));}
    @DeleteMapping("/{id}") public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id){service.delete(id); return ResponseEntity.ok(ApiResponse.success("Property deleted", null));}
    @GetMapping("/project/{projectId}") public ResponseEntity<ApiResponse<List<PropertyResponseDTO>>> byProject(@PathVariable Long projectId){return ResponseEntity.ok(ApiResponse.success("Properties by project", service.getByProjectId(projectId)));}
}
