package com.aurov.backend.repository;

import com.aurov.backend.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface PropertyRepository extends JpaRepository<Property, Long> {
    List<Property> findByProjectId(Long projectId);
    List<Property> findByStatus(PropertyStatus status);
}
