package com.aurov.backend.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "leave_requests")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LeaveRequest extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "requested_by")
    private User requestedBy;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assigned_to_manager")
    private User assignedToManager;

    @NotBlank
    @Column(nullable = false)
    private String employeeName;

    private String employeeCode;
    private String employeeRole;
    private String leaveType;

    private LocalDate fromDate;
    private LocalDate toDate;
    private Integer totalDays;

    @Column(length = 2500)
    private String reason;

    @Column(length = 2500)
    private String managerRemarks;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private LeaveStatus status = LeaveStatus.PENDING;

    @Column(nullable = false)
    private boolean adminVisible = true;

    @Column(nullable = false)
    private boolean managerVisible = true;

    @Column(nullable = false)
    private boolean hrVisible = true;
}
