package com.aurov.backend.controller;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import com.aurov.backend.response.ApiResponse;
import com.aurov.backend.service.ProjectService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/projects") @RequiredArgsConstructor
public class ProjectController {
    private final ProjectService service;
    @GetMapping public ResponseEntity<ApiResponse<List<ProjectResponseDTO>>> all(){return ResponseEntity.ok(ApiResponse.success("Project list", service.getAll()));}
    @GetMapping("/{id}") public ResponseEntity<ApiResponse<ProjectResponseDTO>> one(@PathVariable Long id){return ResponseEntity.ok(ApiResponse.success("Project details", service.getById(id)));}
    @PostMapping public ResponseEntity<ApiResponse<ProjectResponseDTO>> create(@Valid @RequestBody ProjectRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Project created", service.create(request)));}
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<ProjectResponseDTO>> update(@PathVariable Long id,@Valid @RequestBody ProjectRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Project updated", service.update(id,request)));}
    @DeleteMapping("/{id}") public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id){service.delete(id); return ResponseEntity.ok(ApiResponse.success("Project deleted", null));}
}
