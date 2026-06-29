package com.aurov.backend.service.impl;

import com.aurov.backend.dto.LeaveRequestDTO;
import com.aurov.backend.dto.LeaveResponseDTO;
import com.aurov.backend.dto.NotificationRequestDTO;
import com.aurov.backend.entity.*;
import com.aurov.backend.exception.ResourceNotFoundException;
import com.aurov.backend.repository.LeaveRequestRepository;
import com.aurov.backend.repository.UserRepository;
import com.aurov.backend.service.LeaveRequestService;
import com.aurov.backend.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@RequiredArgsConstructor
public class LeaveRequestServiceImpl implements LeaveRequestService {

    private final LeaveRequestRepository repo;
    private final UserRepository userRepo;
    private final NotificationService notificationService;

    @Override
    @Transactional
    public LeaveResponseDTO create(LeaveRequestDTO r) {
        User requestedBy = r.getRequestedById() != null ? userRepo.findById(r.getRequestedById()).orElse(null) : null;
        User manager = r.getAssignedToManagerId() != null ? userRepo.findById(r.getAssignedToManagerId()).orElse(null) : null;
        Integer days = r.getTotalDays();
        if (days == null && r.getFromDate() != null && r.getToDate() != null) {
            days = (int) ChronoUnit.DAYS.between(r.getFromDate(), r.getToDate()) + 1;
        }

        LeaveRequest leave = LeaveRequest.builder()
                .requestedBy(requestedBy)
                .assignedToManager(manager)
                .employeeName(r.getEmployeeName())
                .employeeCode(r.getEmployeeCode())
                .employeeRole(r.getEmployeeRole())
                .leaveType(r.getLeaveType())
                .fromDate(r.getFromDate())
                .toDate(r.getToDate())
                .totalDays(days)
                .reason(r.getReason())
                .managerRemarks(r.getManagerRemarks())
                .status(r.getStatus() == null ? LeaveStatus.PENDING : r.getStatus())
                .adminVisible(r.getAdminVisible() == null || r.getAdminVisible())
                .managerVisible(r.getManagerVisible() == null || r.getManagerVisible())
                .hrVisible(r.getHrVisible() == null || r.getHrVisible())
                .build();
        LeaveRequest saved = repo.save(leave);
        notifyAdminHrAndManager(saved, "New Leave Request", saved.getEmployeeName() + " requested " + saved.getLeaveType());
        return toDto(saved);
    }

    @Override
    @Transactional
    public LeaveResponseDTO update(Long id, LeaveRequestDTO r) {
        LeaveRequest leave = find(id);
        leave.setEmployeeName(r.getEmployeeName());
        leave.setEmployeeCode(r.getEmployeeCode());
        leave.setEmployeeRole(r.getEmployeeRole());
        leave.setLeaveType(r.getLeaveType());
        leave.setFromDate(r.getFromDate());
        leave.setToDate(r.getToDate());
        leave.setTotalDays(r.getTotalDays());
        leave.setReason(r.getReason());
        leave.setManagerRemarks(r.getManagerRemarks());
        if (r.getAssignedToManagerId() != null) {
            leave.setAssignedToManager(userRepo.findById(r.getAssignedToManagerId()).orElse(null));
        }
        if (r.getStatus() != null) leave.setStatus(r.getStatus());
        if (r.getAdminVisible() != null) leave.setAdminVisible(r.getAdminVisible());
        if (r.getManagerVisible() != null) leave.setManagerVisible(r.getManagerVisible());
        if (r.getHrVisible() != null) leave.setHrVisible(r.getHrVisible());
        return toDto(repo.save(leave));
    }

    @Override
    @Transactional
    public LeaveResponseDTO updateStatus(Long id, LeaveStatus status, String remarks) {
        LeaveRequest leave = find(id);
        leave.setStatus(status);
        leave.setManagerRemarks(remarks);
        LeaveRequest saved = repo.save(leave);
        if (saved.getRequestedBy() != null) {
            notificationService.create(NotificationRequestDTO.builder()
                    .userId(saved.getRequestedBy().getId())
                    .title("Leave Status Updated")
                    .message("Your leave request is " + status)
                    .type(NotificationType.LEAVE)
                    .build());
        }
        return toDto(saved);
    }

    @Override
    @Transactional
    public void delete(Long id) {
        repo.delete(find(id));
    }

    @Override
    public LeaveResponseDTO getById(Long id) { return toDto(find(id)); }

    @Override
    public List<LeaveResponseDTO> getAll() { return repo.findAll().stream().map(this::toDto).toList(); }

    @Override
    public List<LeaveResponseDTO> getAdminVisible() { return repo.findByAdminVisibleTrueOrderByCreatedAtDesc().stream().map(this::toDto).toList(); }

    @Override
    public List<LeaveResponseDTO> getHrVisible() { return repo.findByHrVisibleTrueOrderByCreatedAtDesc().stream().map(this::toDto).toList(); }

    @Override
    public List<LeaveResponseDTO> getManagerVisible(Long managerId) { return repo.findByAssignedToManagerIdAndManagerVisibleTrueOrderByCreatedAtDesc(managerId).stream().map(this::toDto).toList(); }

    @Override
    public List<LeaveResponseDTO> getUserLeaves(Long userId) { return repo.findByRequestedByIdOrderByCreatedAtDesc(userId).stream().map(this::toDto).toList(); }

    private LeaveRequest find(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Leave request not found: " + id));
    }

    private void notifyAdminHrAndManager(LeaveRequest leave, String title, String message) {
        userRepo.findByRole(Role.ADMIN).forEach(user -> notifyUser(user, title, message));
        userRepo.findByRole(Role.OPERATIONS_HEAD).forEach(user -> notifyUser(user, title, message));
        userRepo.findByRole(Role.HR).forEach(user -> notifyUser(user, title, message));
        if (leave.getAssignedToManager() != null) notifyUser(leave.getAssignedToManager(), title, message);
    }

    private void notifyUser(User user, String title, String message) {
        notificationService.create(NotificationRequestDTO.builder()
                .userId(user.getId())
                .title(title)
                .message(message)
                .type(NotificationType.LEAVE)
                .build());
    }

    private LeaveResponseDTO toDto(LeaveRequest leave) {
        return LeaveResponseDTO.builder()
                .id(leave.getId())
                .requestedById(leave.getRequestedBy() != null ? leave.getRequestedBy().getId() : null)
                .requestedByName(leave.getRequestedBy() != null ? leave.getRequestedBy().getName() : null)
                .assignedToManagerId(leave.getAssignedToManager() != null ? leave.getAssignedToManager().getId() : null)
                .assignedToManagerName(leave.getAssignedToManager() != null ? leave.getAssignedToManager().getName() : null)
                .employeeName(leave.getEmployeeName())
                .employeeCode(leave.getEmployeeCode())
                .employeeRole(leave.getEmployeeRole())
                .leaveType(leave.getLeaveType())
                .fromDate(leave.getFromDate())
                .toDate(leave.getToDate())
                .totalDays(leave.getTotalDays())
                .reason(leave.getReason())
                .managerRemarks(leave.getManagerRemarks())
                .status(leave.getStatus())
                .adminVisible(leave.isAdminVisible())
                .managerVisible(leave.isManagerVisible())
                .hrVisible(leave.isHrVisible())
                .createdAt(leave.getCreatedAt())
                .updatedAt(leave.getUpdatedAt())
                .build();
    }
}
