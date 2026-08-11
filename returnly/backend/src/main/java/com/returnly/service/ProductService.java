package com.returnly.service;

import com.returnly.exception.ResourceNotFoundException;
import com.returnly.model.Product;
import com.returnly.repository.ProductRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public Page<Product> list(String userId, String search, int page, int size, String sortBy, String direction) {
        Sort.Direction dir = "desc".equalsIgnoreCase(direction) ? Sort.Direction.DESC : Sort.Direction.ASC;
        String sortField = (sortBy == null || sortBy.isBlank()) ? "createdAt" : sortBy;
        Pageable pageable = PageRequest.of(page, size, Sort.by(dir, sortField));

        if (search != null && !search.isBlank()) {
            return productRepository.findByUserIdAndNameContainingIgnoreCase(userId, search, pageable);
        }
        return productRepository.findByUserId(userId, pageable);
    }

    public Product getById(String id, String userId, boolean isAdmin) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        ensureOwnership(product, userId, isAdmin);
        return product;
    }

    public Product create(Product product, String userId) {
        product.setId(null);
        product.setUserId(userId);
        return productRepository.save(product);
    }

    public Product update(String id, Product updates, String userId, boolean isAdmin) {
        Product existing = getById(id, userId, isAdmin);

        existing.setName(updates.getName());
        existing.setCategory(updates.getCategory());
        existing.setBrand(updates.getBrand());
        existing.setPrice(updates.getPrice());
        existing.setImageUrl(updates.getImageUrl());
        existing.setPurchaseDate(updates.getPurchaseDate());
        existing.setWarrantyPeriodMonths(updates.getWarrantyPeriodMonths());
        existing.setRetailer(updates.getRetailer());
        existing.setNotes(updates.getNotes());

        return productRepository.save(existing);
    }

    public void delete(String id, String userId, boolean isAdmin) {
        Product existing = getById(id, userId, isAdmin);
        productRepository.delete(existing);
    }

    public List<Product> expiringSoon(String userId, int withinDays) {
        LocalDate cutoff = LocalDate.now().plusDays(withinDays);
        return productRepository.findByUserId(userId).stream()
                .filter(p -> p.getWarrantyExpiryDate() != null)
                .filter(p -> !p.getWarrantyExpiryDate().isBefore(LocalDate.now()))
                .filter(p -> !p.getWarrantyExpiryDate().isAfter(cutoff))
                .sorted((a, b) -> a.getWarrantyExpiryDate().compareTo(b.getWarrantyExpiryDate()))
                .toList();
    }

    public List<Product> allForUser(String userId) {
        return productRepository.findByUserId(userId);
    }

    private void ensureOwnership(Product product, String userId, boolean isAdmin) {
        if (!isAdmin && !product.getUserId().equals(userId)) {
            throw new ResourceNotFoundException("Product not found with id: " + product.getId());
        }
    }
}
