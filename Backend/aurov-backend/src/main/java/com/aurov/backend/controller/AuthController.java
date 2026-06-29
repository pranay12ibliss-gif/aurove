package com.aurov.backend.controller;

import com.aurov.backend.dto.*;
import com.aurov.backend.response.ApiResponse;
import com.aurov.backend.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/auth") @RequiredArgsConstructor
public class AuthController {
    private final AuthService service;
    @PostMapping("/register") public ResponseEntity<ApiResponse<LoginResponseDTO>> register(@Valid @RequestBody RegisterRequestDTO request){ return ResponseEntity.ok(ApiResponse.success("Registered successfully", service.register(request))); }
    @PostMapping("/login") public ResponseEntity<ApiResponse<LoginResponseDTO>> login(@Valid @RequestBody LoginRequestDTO request){ return ResponseEntity.ok(ApiResponse.success("Login successful", service.login(request))); }
}
