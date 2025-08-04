package com.vibe.greenbank.controller;

import com.vibe.greenbank.entity.User;
import com.vibe.greenbank.service.UserService;
import com.vibe.greenbank.dto.ApiResponse;
import com.vibe.greenbank.dto.LoginRequest;
import com.vibe.greenbank.dto.UserRegistrationRequest;
import com.vibe.greenbank.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.util.Optional;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "http://localhost:4200")
public class UserController {
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @PostMapping("/register")
    public ResponseEntity<ApiResponse<User>> registerUser(@Valid @RequestBody UserRegistrationRequest request) {
        try {
            User user = userService.createUser(
                request.getUsername(),
                request.getEmail(),
                request.getPassword(),
                request.getFullName()
            );
            
            // Remove password from response
            user.setPassword(null);
            
            return ResponseEntity.ok(new ApiResponse<>(true, "User registered successfully", user));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }
    
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<Map<String, Object>>> loginUser(@Valid @RequestBody LoginRequest request) {
        try {
            Optional<User> userOpt = userService.findByUsername(request.getUsername());
            
            if (userOpt.isPresent()) {
                User user = userOpt.get();
                
                if (userService.validatePassword(request.getPassword(), user.getPassword())) {
                    String token = jwtUtil.generateToken(user.getUsername());
                    
                    Map<String, Object> response = new HashMap<>();
                    response.put("token", token);
                    response.put("user", user);
                    
                    // Remove password from response
                    user.setPassword(null);
                    
                    return ResponseEntity.ok(new ApiResponse<>(true, "Login successful", response));
                }
            }
            
            return ResponseEntity.badRequest()
                .body(new ApiResponse<>(false, "Invalid credentials", null));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }
    
    @GetMapping("/{userId}")
    public ResponseEntity<ApiResponse<User>> getUserById(@PathVariable Long userId) {
        try {
            Optional<User> userOpt = userService.findById(userId);
            
            if (userOpt.isPresent()) {
                User user = userOpt.get();
                user.setPassword(null); // Remove password from response
                return ResponseEntity.ok(new ApiResponse<>(true, "User found", user));
            } else {
                return ResponseEntity.notFound()
                    .build();
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new ApiResponse<>(false, e.getMessage(), null));
        }
    }
}
