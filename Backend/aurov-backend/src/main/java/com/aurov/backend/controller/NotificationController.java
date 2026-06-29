package com.aurov.backend.controller;

import com.aurov.backend.dto.NotificationRequestDTO;
import com.aurov.backend.dto.NotificationResponseDTO;
import com.aurov.backend.response.ApiResponse;
import com.aurov.backend.service.NotificationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {
    private final NotificationService service;

    @GetMapping
    public ResponseEntity<ApiResponse<List<NotificationResponseDTO>>> all() {
        return ResponseEntity.ok(ApiResponse.success("Notification list", service.getAll()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<NotificationResponseDTO>> one(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Notification details", service.getById(id)));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<NotificationResponseDTO>>> byUser(@PathVariable Long userId) {
        return ResponseEntity.ok(ApiResponse.success("User notifications", service.getByUserId(userId)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<NotificationResponseDTO>> create(@Valid @RequestBody NotificationRequestDTO request) {
        return ResponseEntity.ok(ApiResponse.success("Notification created", service.create(request)));
    }

    @PutMapping("/{id}/read")
    public ResponseEntity<ApiResponse<NotificationResponseDTO>> markRead(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Notification marked as read", service.markRead(id)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Notification deleted", null));
    }
}
