package com.returnly.model;

import jakarta.validation.constraints.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;

/**
 * A purchased product tracked for warranty purposes. The warranty expiry
 * date is derived from purchaseDate + warrantyPeriodMonths and exposed via
 * convenience getters so the frontend never has to compute it itself.
 */
@Document(collection = "products")
public class Product {

    @Id
    private String id;

    @NotBlank(message = "Product name is required")
    @Size(max = 120, message = "Product name is too long")
    private String name;

    @NotBlank(message = "Category is required")
    private String category;

    @NotBlank(message = "Brand is required")
    private String brand;

    @NotNull(message = "Price is required")
    @Positive(message = "Price must be greater than zero")
    private Double price;

    private String imageUrl;

    @NotNull(message = "Purchase date is required")
    @PastOrPresent(message = "Purchase date cannot be in the future")
    private LocalDate purchaseDate;

    @NotNull(message = "Warranty period is required")
    @Min(value = 0, message = "Warranty period cannot be negative")
    @Max(value = 240, message = "Warranty period is unrealistically long")
    private Integer warrantyPeriodMonths;

    private String retailer;

    private String notes;

    @Indexed
    private String userId;

    @CreatedDate
    private LocalDateTime createdAt;

    public Product() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getBrand() {
        return brand;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public LocalDate getPurchaseDate() {
        return purchaseDate;
    }

    public void setPurchaseDate(LocalDate purchaseDate) {
        this.purchaseDate = purchaseDate;
    }

    public Integer getWarrantyPeriodMonths() {
        return warrantyPeriodMonths;
    }

    public void setWarrantyPeriodMonths(Integer warrantyPeriodMonths) {
        this.warrantyPeriodMonths = warrantyPeriodMonths;
    }

    public String getRetailer() {
        return retailer;
    }

    public void setRetailer(String retailer) {
        this.retailer = retailer;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    /** Computed warranty expiry date, exposed to API consumers. */
    public LocalDate getWarrantyExpiryDate() {
        if (purchaseDate == null || warrantyPeriodMonths == null) {
            return null;
        }
        return purchaseDate.plusMonths(warrantyPeriodMonths);
    }

    /** True if the warranty has already lapsed. */
    public boolean isWarrantyExpired() {
        LocalDate expiry = getWarrantyExpiryDate();
        return expiry != null && expiry.isBefore(LocalDate.now());
    }

    /** Number of whole days remaining until the warranty expires (negative if already expired). */
    public long getDaysUntilExpiry() {
        LocalDate expiry = getWarrantyExpiryDate();
        if (expiry == null) {
            return 0;
        }
        return ChronoUnit.DAYS.between(LocalDate.now(), expiry);
    }
}
