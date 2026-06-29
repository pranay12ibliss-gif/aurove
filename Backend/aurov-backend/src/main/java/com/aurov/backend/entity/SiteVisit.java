package com.aurov.backend.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "site_visits")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class SiteVisit extends BaseEntity {
    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "property_id")
    private Property property;

    @NotNull
    private LocalDate visitDate;

    @NotNull
    private LocalTime visitTime;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private SiteVisitStatus status = SiteVisitStatus.PENDING;

    @Column(length = 2000)
    private String remarks;
}
