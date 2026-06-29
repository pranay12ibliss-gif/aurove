package com.aurov.backend.service.impl;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.User;
import com.aurov.backend.exception.ResourceNotFoundException;
import com.aurov.backend.mapper.EntityDtoMapper;
import com.aurov.backend.repository.UserRepository;
import com.aurov.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service @RequiredArgsConstructor
public class UserServiceImpl implements UserService {
    private final UserRepository repo; private final EntityDtoMapper mapper; private final PasswordEncoder encoder;
    @Override @Transactional public UserResponseDTO create(UserRequestDTO r){ User e=User.builder().name(r.getName()).email(r.getEmail()).phone(r.getPhone()).password(encoder.encode(r.getPassword())).role(r.getRole()).active(r.getActive()==null||r.getActive()).build(); return mapper.toUser(repo.save(e));}
    @Override @Transactional public UserResponseDTO update(Long id, UserRequestDTO r){ User e=find(id); e.setName(r.getName()); e.setEmail(r.getEmail()); e.setPhone(r.getPhone()); if(r.getPassword()!=null&&!r.getPassword().isBlank()) e.setPassword(encoder.encode(r.getPassword())); e.setRole(r.getRole()); if(r.getActive()!=null)e.setActive(r.getActive()); return mapper.toUser(repo.save(e));}
    @Override @Transactional public void delete(Long id){ repo.delete(find(id));}
    @Override public UserResponseDTO getById(Long id){return mapper.toUser(find(id));}
    @Override public List<UserResponseDTO> getAll(){return repo.findAll().stream().map(mapper::toUser).toList();}
    private User find(Long id){return repo.findById(id).orElseThrow(()->new ResourceNotFoundException("User not found: "+id));}
}
