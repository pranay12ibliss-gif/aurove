package com.aurov.backend.service.impl;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import com.aurov.backend.exception.ResourceNotFoundException;
import com.aurov.backend.mapper.EntityDtoMapper;
import com.aurov.backend.repository.*;
import com.aurov.backend.service.PropertyService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service @RequiredArgsConstructor
public class PropertyServiceImpl implements PropertyService {
    private final PropertyRepository repo; private final ProjectRepository projectRepo; private final EntityDtoMapper mapper;
    @Override @Transactional public PropertyResponseDTO create(PropertyRequestDTO r){ Project p=projectRepo.findById(r.getProjectId()).orElseThrow(()->new ResourceNotFoundException("Project not found: "+r.getProjectId())); Property e=Property.builder().project(p).propertyType(r.getPropertyType()).unitNumber(r.getUnitNumber()).area(r.getArea()).facing(r.getFacing()).price(r.getPrice()).status(r.getStatus()==null?PropertyStatus.AVAILABLE:r.getStatus()).floorNumber(r.getFloorNumber()).blockName(r.getBlockName()).layoutX(r.getLayoutX()).layoutY(r.getLayoutY()).layoutWidth(r.getLayoutWidth()).layoutHeight(r.getLayoutHeight()).images(r.getImages()).build(); return mapper.toProperty(repo.save(e));}
    @Override @Transactional public PropertyResponseDTO update(Long id, PropertyRequestDTO r){ Property e=find(id); if(r.getProjectId()!=null)e.setProject(projectRepo.findById(r.getProjectId()).orElseThrow(()->new ResourceNotFoundException("Project not found: "+r.getProjectId()))); e.setPropertyType(r.getPropertyType()); e.setUnitNumber(r.getUnitNumber()); e.setArea(r.getArea()); e.setFacing(r.getFacing()); e.setPrice(r.getPrice()); if(r.getStatus()!=null)e.setStatus(r.getStatus()); e.setFloorNumber(r.getFloorNumber()); e.setBlockName(r.getBlockName()); e.setLayoutX(r.getLayoutX()); e.setLayoutY(r.getLayoutY()); e.setLayoutWidth(r.getLayoutWidth()); e.setLayoutHeight(r.getLayoutHeight()); e.setImages(r.getImages()); return mapper.toProperty(repo.save(e));}
    @Override @Transactional public void delete(Long id){repo.delete(find(id));}
    @Override public PropertyResponseDTO getById(Long id){return mapper.toProperty(find(id));}
    @Override public List<PropertyResponseDTO> getAll(){return repo.findAll().stream().map(mapper::toProperty).toList();}
    @Override public List<PropertyResponseDTO> getByProjectId(Long projectId){return repo.findByProjectId(projectId).stream().map(mapper::toProperty).toList();}
    private Property find(Long id){return repo.findById(id).orElseThrow(()->new ResourceNotFoundException("Property not found: "+id));}
}
