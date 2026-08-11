package com.returnly.controller;

import com.returnly.model.ReturnRequest;
import com.returnly.model.ReturnStatus;
import com.returnly.security.CurrentUserProvider;
import com.returnly.service.ReturnRequestService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/returns")
@Tag(name = "Return Requests", description = "Raise and manage product return / warranty claim requests")
public class ReturnRequestController {

    private final ReturnRequestService returnRequestService;
    private final CurrentUserProvider currentUserProvider;

    public ReturnRequestController(ReturnRequestService returnRequestService, CurrentUserProvider currentUserProvider) {
        this.returnRequestService = returnRequestService;
        this.currentUserProvider = currentUserProvider;
    }

    @Operation(summary = "List return requests (own requests for USER, all requests for ADMIN)")
    @GetMapping
    public ResponseEntity<Page<ReturnRequest>> list(
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "9") int size) {
        return ResponseEntity.ok(returnRequestService.list(
                currentUserProvider.getUserId(), currentUserProvider.isAdmin(), status, page, size));
    }

    @Operation(summary = "Get a single return request by id")
    @GetMapping("/{id}")
    public ResponseEntity<ReturnRequest> getById(@PathVariable String id) {
        return ResponseEntity.ok(returnRequestService.getById(id, currentUserProvider.getUserId(), currentUserProvider.isAdmin()));
    }

    @Operation(summary = "Raise a new return / warranty claim request")
    @PostMapping
    public ResponseEntity<ReturnRequest> create(@Valid @RequestBody ReturnRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(returnRequestService.create(request, currentUserProvider.getUserId()));
    }

    @Operation(summary = "Approve, reject or complete a return request (admin only)")
    @PreAuthorize("hasRole('ADMIN')")
    @PatchMapping("/{id}/status")
    public ResponseEntity<ReturnRequest> updateStatus(@PathVariable String id, @Valid @RequestBody StatusUpdate update) {
        return ResponseEntity.ok(returnRequestService.updateStatus(id, update.getStatus(), update.getAdminComment()));
    }

    @Operation(summary = "Cancel / delete a return request")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        returnRequestService.delete(id, currentUserProvider.getUserId(), currentUserProvider.isAdmin());
        return ResponseEntity.noContent().build();
    }

    /** Lightweight request holder for the status-update endpoint (admin decision + optional comment). */
    public static class StatusUpdate {

        @NotNull(message = "Status is required")
        private ReturnStatus status;

        private String adminComment;

        public ReturnStatus getStatus() {
            return status;
        }

        public void setStatus(ReturnStatus status) {
            this.status = status;
        }

        public String getAdminComment() {
            return adminComment;
        }

        public void setAdminComment(String adminComment) {
            this.adminComment = adminComment;
        }
    }
}
