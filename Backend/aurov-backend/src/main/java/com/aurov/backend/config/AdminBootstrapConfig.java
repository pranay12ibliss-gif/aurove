package com.aurov.backend.config;

import com.aurov.backend.entity.Role;
import com.aurov.backend.entity.User;
import com.aurov.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
@RequiredArgsConstructor
public class AdminBootstrapConfig {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.bootstrap.admin.enabled:true}")
    private boolean enabled;

    @Value("${app.bootstrap.admin.name:Aurov Operations Head}")
    private String name;

    @Value("${app.bootstrap.admin.email:admin@aurov.com}")
    private String email;

    @Value("${app.bootstrap.admin.phone:9999999999}")
    private String phone;

    @Value("${app.bootstrap.admin.password:Admin@12345}")
    private String password;

    @Bean
    public CommandLineRunner bootstrapAdmin() {
        return args -> {
            if (!enabled || userRepository.existsByEmail(email)) return;
            User admin = User.builder()
                    .name(name)
                    .email(email)
                    .phone(phone)
                    .password(passwordEncoder.encode(password))
                    .role(Role.OPERATIONS_HEAD)
                    .active(true)
                    .build();
            userRepository.save(admin);
        };
    }
}
