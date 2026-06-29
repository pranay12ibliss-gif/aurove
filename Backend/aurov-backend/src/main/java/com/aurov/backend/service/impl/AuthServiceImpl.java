package com.aurov.backend.service.impl;

import com.aurov.backend.dto.LoginRequestDTO;
import com.aurov.backend.dto.LoginResponseDTO;
import com.aurov.backend.dto.RegisterRequestDTO;
import com.aurov.backend.entity.Customer;
import com.aurov.backend.entity.Employee;
import com.aurov.backend.entity.Role;
import com.aurov.backend.entity.User;
import com.aurov.backend.exception.BadRequestException;
import com.aurov.backend.repository.CustomerRepository;
import com.aurov.backend.repository.EmployeeRepository;
import com.aurov.backend.repository.UserRepository;
import com.aurov.backend.security.JwtService;
import com.aurov.backend.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final CustomerRepository customerRepository;
    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    @Override
    @Transactional
    public LoginResponseDTO register(RegisterRequestDTO request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already registered");
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.CUSTOMER)
                .active(true)
                .build();
        user = userRepository.save(user);

        Customer customer = Customer.builder()
                .name(request.getName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .address(request.getAddress())
                .user(user)
                .build();
        customer = customerRepository.save(customer);

        return toLoginResponse(user, customer, null, jwtService.generateToken(user));
    }

    @Override
    public LoginResponseDTO login(LoginRequestDTO request) {
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadRequestException("Invalid credentials"));
        Customer customer = customerRepository.findByEmail(user.getEmail()).orElse(null);
        Employee employee = employeeRepository.findByEmail(user.getEmail()).orElse(null);
        return toLoginResponse(user, customer, employee, jwtService.generateToken(user));
    }

    private LoginResponseDTO toLoginResponse(User user, Customer customer, Employee employee, String token) {
        return LoginResponseDTO.builder()
                .token(token)
                .userId(user.getId())
                .customerId(customer != null ? customer.getId() : null)
                .employeeId(employee != null ? employee.getId() : null)
                .employeeCode(employee != null ? employee.getEmployeeCode() : null)
                .name(user.getName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .role(user.getRole())
                .build();
    }
}
