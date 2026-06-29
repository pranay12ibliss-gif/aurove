package com.aurov.backend.dto;

import com.aurov.backend.entity.LeaveStatus;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LeaveResponseDTO {
    private Long id;
    private Long requestedById;
    private String requestedByName;
    private Long assignedToManagerId;
    private String assignedToManagerName;
    private String employeeName;
    private String employeeCode;
    private String employeeRole;
    private String leaveType;
    private LocalDate fromDate;
    private LocalDate toDate;
    private Integer totalDays;
    private String reason;
    private String managerRemarks;
    private LeaveStatus status;
    private boolean adminVisible;
    private boolean managerVisible;
    private boolean hrVisible;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
