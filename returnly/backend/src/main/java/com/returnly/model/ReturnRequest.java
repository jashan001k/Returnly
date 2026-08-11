package com.returnly.model;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

/**
 * A request raised by a user to return or claim warranty service on a
 * previously registered product.
 */
@Document(collection = "return_requests")
public class ReturnRequest {

    @Id
    private String id;

    @Indexed
    @NotBlank(message = "Product reference is required")
    private String productId;

    @Indexed
    private String userId;

    @NotBlank(message = "Reason is required")
    @Size(max = 1000, message = "Reason is too long")
    private String reason;

    @NotBlank(message = "Return type is required")
    private String type = "RETURN";

    private ReturnStatus status = ReturnStatus.PENDING;

    private String adminComment;

    @CreatedDate
    private LocalDateTime requestDate;

    private LocalDateTime resolvedDate;

    public ReturnRequest() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getProductId() {
        return productId;
    }

    public void setProductId(String productId) {
        this.productId = productId;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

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

    public LocalDateTime getRequestDate() {
        return requestDate;
    }

    public void setRequestDate(LocalDateTime requestDate) {
        this.requestDate = requestDate;
    }

    public LocalDateTime getResolvedDate() {
        return resolvedDate;
    }

    public void setResolvedDate(LocalDateTime resolvedDate) {
        this.resolvedDate = resolvedDate;
    }
}
