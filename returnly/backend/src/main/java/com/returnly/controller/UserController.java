package com.returnly.controller;

import com.returnly.model.User;
import com.returnly.security.CurrentUserProvider;
import com.returnly.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@Tag(name = "Users", description = "Current user profile management")
public class UserController {

    private final UserService userService;
    private final CurrentUserProvider currentUserProvider;

    public UserController(UserService userService, CurrentUserProvider currentUserProvider) {
        this.userService = userService;
        this.currentUserProvider = currentUserProvider;
    }

    @Operation(summary = "Get the currently authenticated user's profile")
    @GetMapping("/me")
    public ResponseEntity<User> me() {
        return ResponseEntity.ok(userService.getById(currentUserProvider.getUserId()));
    }

    @Operation(summary = "Update the currently authenticated user's profile (name and/or password)")
    @PutMapping("/me")
    public ResponseEntity<User> updateMe(@RequestBody User updates) {
        return ResponseEntity.ok(userService.updateProfile(currentUserProvider.getUserId(), updates));
    }
}
