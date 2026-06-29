package com.aurov.backend.dto;

import com.aurov.backend.entity.LeaveStatus;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LeaveRequestDTO {
    private Long requestedById;
    private Long assignedToManagerId;

    @NotBlank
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
    private Boolean adminVisible;
    private Boolean managerVisible;
    private Boolean hrVisible;
}
