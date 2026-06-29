package com.aurov.backend.repository;

import com.aurov.backend.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface SiteVisitRepository extends JpaRepository<SiteVisit, Long> {
    List<SiteVisit> findByCustomerId(Long customerId);
    List<SiteVisit> findByStatus(SiteVisitStatus status);
}
