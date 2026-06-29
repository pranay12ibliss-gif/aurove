package com.aurov.backend.service.impl;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import com.aurov.backend.exception.ResourceNotFoundException;
import com.aurov.backend.mapper.EntityDtoMapper;
import com.aurov.backend.repository.ProjectRepository;
import com.aurov.backend.service.ProjectService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service @RequiredArgsConstructor
public class ProjectServiceImpl implements ProjectService {
    private final ProjectRepository repo; private final EntityDtoMapper mapper;
    @Override @Transactional public ProjectResponseDTO create(ProjectRequestDTO r){ Project e=Project.builder().name(r.getName()).description(r.getDescription()).location(r.getLocation()).address(r.getAddress()).projectType(r.getProjectType()).layoutImageUrl(r.getLayoutImageUrl()).status(r.getStatus()==null?ProjectStatus.ACTIVE:r.getStatus()).build(); return mapper.toProject(repo.save(e));}
    @Override @Transactional public ProjectResponseDTO update(Long id, ProjectRequestDTO r){ Project e=find(id); e.setName(r.getName()); e.setDescription(r.getDescription()); e.setLocation(r.getLocation()); e.setAddress(r.getAddress()); e.setProjectType(r.getProjectType()); e.setLayoutImageUrl(r.getLayoutImageUrl()); if(r.getStatus()!=null)e.setStatus(r.getStatus()); return mapper.toProject(repo.save(e));}
    @Override @Transactional public void delete(Long id){repo.delete(find(id));}
    @Override public ProjectResponseDTO getById(Long id){return mapper.toProject(find(id));}
    @Override public List<ProjectResponseDTO> getAll(){return repo.findAll().stream().map(mapper::toProject).toList();}
    private Project find(Long id){return repo.findById(id).orElseThrow(()->new ResourceNotFoundException("Project not found: "+id));}
}
