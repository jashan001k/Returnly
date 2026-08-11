package com.returnly.security;

import com.returnly.model.Role;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

/** Small helper used by controllers to read the currently authenticated user from the security context. */
@Component
public class CurrentUserProvider {

    public AuthenticatedUser get() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        return (AuthenticatedUser) authentication.getPrincipal();
    }

    public String getUserId() {
        return get().getUser().getId();
    }

    public boolean isAdmin() {
        return get().getUser().getRole() == Role.ADMIN;
    }
}
