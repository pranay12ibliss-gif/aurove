package com.aurov.backend.service.impl;

import com.aurov.backend.dto.*;
import com.aurov.backend.entity.*;
import com.aurov.backend.exception.ResourceNotFoundException;
import com.aurov.backend.mapper.EntityDtoMapper;
import com.aurov.backend.repository.*;
import com.aurov.backend.service.*;
import com.aurov.backend.util.PasswordGenerator;
import com.aurov.backend.util.RoleUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service @RequiredArgsConstructor
public class EmployeeServiceImpl implements EmployeeService {
    private final EmployeeRepository repo; private final UserRepository userRepo; private final EntityDtoMapper mapper; private final PasswordEncoder encoder; private final EmailService emailService;
    @Override @Transactional public EmployeeResponseDTO create(EmployeeRequestDTO r){ String raw= PasswordGenerator.generate(10); String code = (r.getEmployeeCode()!=null&&!r.getEmployeeCode().isBlank())?r.getEmployeeCode():RoleUtil.code(r.getRole())+"-"+System.currentTimeMillis()%1000000; User u=User.builder().name(r.getName()).email(r.getEmail()).phone(r.getPhone()).password(encoder.encode(raw)).role(r.getRole()).active(r.getActive()==null||r.getActive()).build(); u=userRepo.save(u); Employee e=Employee.builder().employeeCode(code).name(r.getName()).email(r.getEmail()).phone(r.getPhone()).role(r.getRole()).department(r.getDepartment()).managerId(r.getManagerId()).active(r.getActive()==null||r.getActive()).createdBy(r.getCreatedBy()).user(u).passwordRawForEmailOnly(raw).build(); e=repo.save(e); emailService.sendCredentialsEmail(e.getEmail(), e.getName(), e.getRole().name(), e.getEmployeeCode(), raw); e.setPasswordRawForEmailOnly(raw); return mapper.toEmployee(e);}
    @Override @Transactional public EmployeeResponseDTO update(Long id, EmployeeRequestDTO r){ Employee e=find(id); e.setEmployeeCode(r.getEmployeeCode()!=null?r.getEmployeeCode():e.getEmployeeCode()); e.setName(r.getName()); e.setEmail(r.getEmail()); e.setPhone(r.getPhone()); e.setRole(r.getRole()); e.setDepartment(r.getDepartment()); e.setManagerId(r.getManagerId()); e.setCreatedBy(r.getCreatedBy()); if(r.getActive()!=null)e.setActive(r.getActive()); if(e.getUser()!=null){User u=e.getUser(); u.setName(e.getName()); u.setEmail(e.getEmail()); u.setPhone(e.getPhone()); u.setRole(e.getRole()); u.setActive(e.isActive()); userRepo.save(u);} return mapper.toEmployee(repo.save(e));}
    @Override @Transactional public void delete(Long id){ repo.delete(find(id));}
    @Override public EmployeeResponseDTO getById(Long id){return mapper.toEmployee(find(id));}
    @Override public List<EmployeeResponseDTO> getAll(){return repo.findAll().stream().map(mapper::toEmployee).toList();}
    @Override public List<EmployeeResponseDTO> getByRole(Role role){return repo.findByRole(role).stream().map(mapper::toEmployee).toList();}
    @Override public List<EmployeeResponseDTO> getByManagerId(Long managerId){return repo.findByManagerId(managerId).stream().map(mapper::toEmployee).toList();}
    private Employee find(Long id){return repo.findById(id).orElseThrow(()->new ResourceNotFoundException("Employee not found: "+id));}
}
