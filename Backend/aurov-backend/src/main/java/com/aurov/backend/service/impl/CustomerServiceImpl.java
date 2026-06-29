package com.aurov.backend.service.impl;

import com.aurov.backend.dto.CustomerRequestDTO;
import com.aurov.backend.dto.CustomerResponseDTO;
import com.aurov.backend.entity.Customer;
import com.aurov.backend.entity.Role;
import com.aurov.backend.entity.User;
import com.aurov.backend.exception.ResourceNotFoundException;
import com.aurov.backend.mapper.EntityDtoMapper;
import com.aurov.backend.repository.CustomerRepository;
import com.aurov.backend.repository.UserRepository;
import com.aurov.backend.service.CustomerService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomerServiceImpl implements CustomerService {

    private final CustomerRepository repo;
    private final UserRepository userRepo;
    private final EntityDtoMapper mapper;
    private final PasswordEncoder encoder;

    @Override
    @Transactional
    public CustomerResponseDTO create(CustomerRequestDTO r) {
        User user = null;
        if (r.getUserId() != null) {
            user = userRepo.findById(r.getUserId()).orElse(null);
        } else if (r.getEmail() != null && !r.getEmail().isBlank() && r.getPassword() != null && !r.getPassword().isBlank()) {
            user = userRepo.save(User.builder()
                    .name(r.getName())
                    .email(r.getEmail())
                    .phone(r.getPhone())
                    .password(encoder.encode(r.getPassword()))
                    .role(Role.CUSTOMER)
                    .active(true)
                    .build());
        }

        Customer customer = Customer.builder()
                .name(r.getName())
                .email(r.getEmail())
                .phone(r.getPhone())
                .address(r.getAddress())
                .alternatePhone(r.getAlternatePhone())
                .dob(r.getDob())
                .gender(r.getGender())
                .occupation(r.getOccupation())
                .city(r.getCity())
                .state(r.getState())
                .pincode(r.getPincode())
                .idProof(r.getIdProof())
                .emergencyContact(r.getEmergencyContact())
                .avatar(r.getAvatar())
                .user(user)
                .build();
        return mapper.toCustomer(repo.save(customer));
    }

    @Override
    @Transactional
    public CustomerResponseDTO update(Long id, CustomerRequestDTO r) {
        Customer customer = find(id);
        customer.setName(r.getName());
        customer.setEmail(r.getEmail());
        customer.setPhone(r.getPhone());
        customer.setAddress(r.getAddress());
        customer.setAlternatePhone(r.getAlternatePhone());
        customer.setDob(r.getDob());
        customer.setGender(r.getGender());
        customer.setOccupation(r.getOccupation());
        customer.setCity(r.getCity());
        customer.setState(r.getState());
        customer.setPincode(r.getPincode());
        customer.setIdProof(r.getIdProof());
        customer.setEmergencyContact(r.getEmergencyContact());
        customer.setAvatar(r.getAvatar());

        if (r.getUserId() != null) {
            customer.setUser(userRepo.findById(r.getUserId()).orElse(null));
        }

        if (customer.getUser() != null) {
            User user = customer.getUser();
            user.setName(customer.getName());
            user.setEmail(customer.getEmail());
            user.setPhone(customer.getPhone());
            userRepo.save(user);
        }

        return mapper.toCustomer(repo.save(customer));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        repo.delete(find(id));
    }

    @Override
    public CustomerResponseDTO getById(Long id) {
        return mapper.toCustomer(find(id));
    }

    @Override
    public List<CustomerResponseDTO> getAll() {
        return repo.findAll().stream().map(mapper::toCustomer).toList();
    }

    private Customer find(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Customer not found: " + id));
    }
}
