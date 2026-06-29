package com.aurov.backend.controller;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import com.aurov.backend.response.ApiResponse;
import com.aurov.backend.service.TaskService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/tasks") @RequiredArgsConstructor
public class TaskController {
    private final TaskService service;
    @GetMapping public ResponseEntity<ApiResponse<List<TaskResponseDTO>>> all(){return ResponseEntity.ok(ApiResponse.success("Task list", service.getAll()));}
    @GetMapping("/{id}") public ResponseEntity<ApiResponse<TaskResponseDTO>> one(@PathVariable Long id){return ResponseEntity.ok(ApiResponse.success("Task details", service.getById(id)));}
    @PostMapping public ResponseEntity<ApiResponse<TaskResponseDTO>> create(@Valid @RequestBody TaskRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Task created", service.create(request)));}
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<TaskResponseDTO>> update(@PathVariable Long id,@Valid @RequestBody TaskRequestDTO request){return ResponseEntity.ok(ApiResponse.success("Task updated", service.update(id,request)));}
    @DeleteMapping("/{id}") public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id){service.delete(id); return ResponseEntity.ok(ApiResponse.success("Task deleted", null));}
    @GetMapping("/assigned/{userId}") public ResponseEntity<ApiResponse<List<TaskResponseDTO>>> assigned(@PathVariable Long userId){return ResponseEntity.ok(ApiResponse.success("Assigned tasks", service.getByAssignedToId(userId)));}
    @PutMapping("/{id}/status") public ResponseEntity<ApiResponse<TaskResponseDTO>> status(@PathVariable Long id,@RequestParam TaskStatus status){return ResponseEntity.ok(ApiResponse.success("Task status updated", service.updateStatus(id,status)));}
}
