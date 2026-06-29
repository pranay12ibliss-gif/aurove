package com.aurov.backend.service.impl;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import com.aurov.backend.exception.ResourceNotFoundException;
import com.aurov.backend.mapper.EntityDtoMapper;
import com.aurov.backend.repository.*;
import com.aurov.backend.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service @RequiredArgsConstructor
public class NotificationServiceImpl implements NotificationService {
    private final NotificationRepository repo; private final UserRepository userRepo; private final EntityDtoMapper mapper;
    @Override @Transactional public NotificationResponseDTO create(NotificationRequestDTO r){ User u=r.getUserId()!=null?userRepo.findById(r.getUserId()).orElse(null):null; Notification e=Notification.builder().user(u).title(r.getTitle()).message(r.getMessage()).type(r.getType()==null?NotificationType.GENERAL:r.getType()).readStatus(r.getReadStatus()!=null&&r.getReadStatus()).build(); return mapper.toNotification(repo.save(e));}
    @Override @Transactional public NotificationResponseDTO markRead(Long id){ Notification e=find(id); e.setReadStatus(true); return mapper.toNotification(repo.save(e));}
    @Override @Transactional public void delete(Long id){repo.delete(find(id));}
    @Override public NotificationResponseDTO getById(Long id){return mapper.toNotification(find(id));}
    @Override public List<NotificationResponseDTO> getAll(){return repo.findAll().stream().map(mapper::toNotification).toList();}
    @Override public List<NotificationResponseDTO> getByUserId(Long userId){return repo.findByUserIdOrderByCreatedAtDesc(userId).stream().map(mapper::toNotification).toList();}
    private Notification find(Long id){return repo.findById(id).orElseThrow(()->new ResourceNotFoundException("Notification not found: "+id));}
}
