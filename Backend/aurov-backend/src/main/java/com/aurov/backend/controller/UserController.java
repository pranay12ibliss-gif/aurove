package com.aurov.backend.controller;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import com.aurov.backend.response.ApiResponse;
import com.aurov.backend.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/users") @RequiredArgsConstructor
public class UserController {
    private final UserService service;
    @GetMapping public ResponseEntity<ApiResponse<List<UserResponseDTO>>> all(){return ResponseEntity.ok(ApiResponse.success("User list", service.getAll()));}
    @GetMapping("/{id}") public ResponseEntity<ApiResponse<UserResponseDTO>> one(@PathVariable Long id){return ResponseEntity.ok(ApiResponse.success("User details", service.getById(id)));}
    @PostMapping public ResponseEntity<ApiResponse<UserResponseDTO>> create(@Valid @RequestBody UserRequestDTO request){return ResponseEntity.ok(ApiResponse.success("User created", service.create(request)));}
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<UserResponseDTO>> update(@PathVariable Long id,@Valid @RequestBody UserRequestDTO request){return ResponseEntity.ok(ApiResponse.success("User updated", service.update(id,request)));}
    @DeleteMapping("/{id}") public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id){service.delete(id); return ResponseEntity.ok(ApiResponse.success("User deleted", null));}
}
