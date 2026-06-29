package com.aurov.backend.service.impl;

import com.aurov.backend.dto.ComplaintRequestDTO;
import com.aurov.backend.dto.ComplaintResponseDTO;
import com.aurov.backend.dto.NotificationRequestDTO;
import com.aurov.backend.entity.Complaint;
import com.aurov.backend.entity.ComplaintStatus;
import com.aurov.backend.entity.NotificationType;
import com.aurov.backend.entity.Role;
import com.aurov.backend.entity.User;
import com.aurov.backend.exception.ResourceNotFoundException;
import com.aurov.backend.mapper.EntityDtoMapper;
import com.aurov.backend.repository.ComplaintRepository;
import com.aurov.backend.repository.UserRepository;
import com.aurov.backend.service.ComplaintService;
import com.aurov.backend.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ComplaintServiceImpl implements ComplaintService {

    private final ComplaintRepository repo;
    private final UserRepository userRepo;
    private final EntityDtoMapper mapper;
    private final NotificationService notificationService;

    @Override
    @Transactional
    public ComplaintResponseDTO create(ComplaintRequestDTO r) {
        User raised = r.getRaisedById() != null
                ? userRepo.findById(r.getRaisedById()).orElse(null)
                : null;

        User manager = r.getAssignedToManagerId() != null
                ? userRepo.findById(r.getAssignedToManagerId()).orElse(null)
                : null;

        Complaint complaint = Complaint.builder()
                .raisedBy(raised)
                .assignedToManager(manager)
                .title(r.getTitle())
                .description(r.getDescription())
                .roleSource(r.getRoleSource())
                .status(r.getStatus() == null ? ComplaintStatus.OPEN : r.getStatus())
                .adminVisible(r.getAdminVisible() == null || r.getAdminVisible())
                .managerVisible(r.getManagerVisible() == null || r.getManagerVisible())
                .build();

        Complaint savedComplaint = repo.save(complaint);

        notifyAdmins("New Complaint", savedComplaint.getTitle(), NotificationType.ISSUE);
        if (savedComplaint.getAssignedToManager() != null && savedComplaint.isManagerVisible()) {
            notificationService.create(NotificationRequestDTO.builder()
                    .userId(savedComplaint.getAssignedToManager().getId())
                    .title("New Executive Issue")
                    .message(savedComplaint.getTitle())
                    .type(NotificationType.ISSUE)
                    .build());
        }
        if (savedComplaint.getRaisedBy() != null) {
            notificationService.create(NotificationRequestDTO.builder()
                    .userId(savedComplaint.getRaisedBy().getId())
                    .title("Issue Sent")
                    .message("Your issue was sent to admin/manager.")
                    .type(NotificationType.ISSUE)
                    .build());
        }

        return mapper.toComplaint(savedComplaint);
    }

    @Override
    @Transactional
    public ComplaintResponseDTO update(Long id, ComplaintRequestDTO r) {
        Complaint complaint = find(id);
        complaint.setTitle(r.getTitle());
        complaint.setDescription(r.getDescription());
        complaint.setRoleSource(r.getRoleSource());
        complaint.setAssignedToManager(r.getAssignedToManagerId() != null
                ? userRepo.findById(r.getAssignedToManagerId()).orElse(null)
                : null);

        if (r.getStatus() != null) {
            complaint.setStatus(r.getStatus());
        }
        if (r.getAdminVisible() != null) {
            complaint.setAdminVisible(r.getAdminVisible());
        }
        if (r.getManagerVisible() != null) {
            complaint.setManagerVisible(r.getManagerVisible());
        }

        return mapper.toComplaint(repo.save(complaint));
    }

    @Override
    @Transactional
    public ComplaintResponseDTO updateStatus(Long id, ComplaintStatus status) {
        Complaint complaint = find(id);
        complaint.setStatus(status);
        Complaint saved = repo.save(complaint);
        if (saved.getRaisedBy() != null) {
            notificationService.create(NotificationRequestDTO.builder()
                    .userId(saved.getRaisedBy().getId())
                    .title("Issue Status Updated")
                    .message("Your issue status is " + status)
                    .type(NotificationType.ISSUE)
                    .build());
        }
        return mapper.toComplaint(saved);
    }

    @Override
    @Transactional
    public void delete(Long id) {
        repo.delete(find(id));
    }

    @Override
    public ComplaintResponseDTO getById(Long id) {
        return mapper.toComplaint(find(id));
    }

    @Override
    public List<ComplaintResponseDTO> getAll() {
        return repo.findAll().stream().map(mapper::toComplaint).toList();
    }

    @Override
    public List<ComplaintResponseDTO> getAdminVisible() {
        return repo.findByAdminVisibleTrueOrderByCreatedAtDesc()
                .stream()
                .map(mapper::toComplaint)
                .toList();
    }

    @Override
    public List<ComplaintResponseDTO> getManagerVisible(Long managerId) {
        return repo.findByAssignedToManagerIdAndManagerVisibleTrueOrderByCreatedAtDesc(managerId)
                .stream()
                .map(mapper::toComplaint)
                .toList();
    }

    @Override
    public List<ComplaintResponseDTO> getUserComplaints(Long userId) {
        return repo.findByRaisedByIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(mapper::toComplaint)
                .toList();
    }

    private Complaint find(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found: " + id));
    }

    private void notifyAdmins(String title, String message, NotificationType type) {
        userRepo.findByRole(Role.ADMIN).forEach(user ->
                notificationService.create(NotificationRequestDTO.builder()
                        .userId(user.getId())
                        .title(title)
                        .message(message)
                        .type(type)
                        .build())
        );

        userRepo.findByRole(Role.OPERATIONS_HEAD).forEach(user ->
                notificationService.create(NotificationRequestDTO.builder()
                        .userId(user.getId())
                        .title(title)
                        .message(message)
                        .type(type)
                        .build())
        );
    }
}
