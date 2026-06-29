package com.aurov.backend.controller;

import com.aurov.backend.dto.LeaveRequestDTO;
import com.aurov.backend.entity.LeaveStatus;
import com.aurov.backend.response.ApiResponse;
import com.aurov.backend.service.LeaveRequestService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/leaves")
@RequiredArgsConstructor
public class LeaveRequestController {

    private final LeaveRequestService service;

    @GetMapping
    public ApiResponse<?> all() { return ApiResponse.success("Leave requests fetched", service.getAll()); }

    @GetMapping("/{id}")
    public ApiResponse<?> byId(@PathVariable Long id) { return ApiResponse.success("Leave request fetched", service.getById(id)); }

    @GetMapping("/admin")
    public ApiResponse<?> admin() { return ApiResponse.success("Admin leave requests fetched", service.getAdminVisible()); }

    @GetMapping("/hr")
    public ApiResponse<?> hr() { return ApiResponse.success("HR leave requests fetched", service.getHrVisible()); }

    @GetMapping("/manager/{managerId}")
    public ApiResponse<?> manager(@PathVariable Long managerId) { return ApiResponse.success("Manager leave requests fetched", service.getManagerVisible(managerId)); }

    @GetMapping("/user/{userId}")
    public ApiResponse<?> user(@PathVariable Long userId) { return ApiResponse.success("User leave requests fetched", service.getUserLeaves(userId)); }

    @PostMapping
    public ApiResponse<?> create(@Valid @RequestBody LeaveRequestDTO request) { return ApiResponse.success("Leave request created", service.create(request)); }

    @PutMapping("/{id}")
    public ApiResponse<?> update(@PathVariable Long id, @Valid @RequestBody LeaveRequestDTO request) { return ApiResponse.success("Leave request updated", service.update(id, request)); }

    @PutMapping("/{id}/status")
    public ApiResponse<?> status(@PathVariable Long id, @RequestParam LeaveStatus status, @RequestParam(required = false) String remarks) {
        return ApiResponse.success("Leave status updated", service.updateStatus(id, status, remarks));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<?> delete(@PathVariable Long id) { service.delete(id); return ApiResponse.success("Leave request deleted", null); }
}
