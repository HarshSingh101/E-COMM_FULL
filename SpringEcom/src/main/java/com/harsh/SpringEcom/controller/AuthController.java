package com.harsh.SpringEcom.controller;

import com.harsh.SpringEcom.dto.AuthRequest;
import com.harsh.SpringEcom.dto.JwtResponse;
import com.harsh.SpringEcom.model.Roles;
import com.harsh.SpringEcom.model.User;
import com.harsh.SpringEcom.repo.UserRepo;
import com.harsh.SpringEcom.service.JwtService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody AuthRequest request) {
        if(userRepo.findByUsername(request.getUsername()).isPresent()) {

            return ResponseEntity.badRequest()
                    .body("Username already exists");
        }

        User user = User.builder()
                .username(request.getUsername())
                .password(passwordEncoder.encode(request.getPassword()))
                .roles(Roles.ADMIN)
                .build();

        userRepo.save(user);
        System.out.println(user);

        return ResponseEntity.ok("User Registered");
    }


    @PostMapping("/login")
    public ResponseEntity<?> login(
            @Valid @RequestBody AuthRequest authRequest
            )
    {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        authRequest.getUsername(),
                        authRequest.getPassword()
                )
        );
        User user = userRepo.findByUsername(
                authRequest.getUsername()
        ).orElseThrow(() ->
                new UsernameNotFoundException("User not found"));

        String token = jwtService.generateToken(user);

        return ResponseEntity.ok(new JwtResponse(token, 200));

    }
}
