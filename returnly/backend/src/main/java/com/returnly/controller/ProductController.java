package com.returnly.controller;

import com.returnly.model.Product;
import com.returnly.security.CurrentUserProvider;
import com.returnly.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@Tag(name = "Products", description = "Manage purchased products and their warranty coverage")
public class ProductController {

    private final ProductService productService;
    private final CurrentUserProvider currentUserProvider;

    public ProductController(ProductService productService, CurrentUserProvider currentUserProvider) {
        this.productService = productService;
        this.currentUserProvider = currentUserProvider;
    }

    @Operation(summary = "List the current user's products with search, sort and pagination")
    @GetMapping
    public ResponseEntity<Page<Product>> list(
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "9") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String direction) {
        return ResponseEntity.ok(productService.list(currentUserProvider.getUserId(), search, page, size, sortBy, direction));
    }

    @Operation(summary = "Get products expiring within the given number of days (default 30)")
    @GetMapping("/expiring-soon")
    public ResponseEntity<List<Product>> expiringSoon(@RequestParam(defaultValue = "30") int withinDays) {
        return ResponseEntity.ok(productService.expiringSoon(currentUserProvider.getUserId(), withinDays));
    }

    @Operation(summary = "Get a single product by id")
    @GetMapping("/{id}")
    public ResponseEntity<Product> getById(@PathVariable String id) {
        return ResponseEntity.ok(productService.getById(id, currentUserProvider.getUserId(), currentUserProvider.isAdmin()));
    }

    @Operation(summary = "Register a new product")
    @PostMapping
    public ResponseEntity<Product> create(@Valid @RequestBody Product product) {
        return ResponseEntity.status(HttpStatus.CREATED).body(productService.create(product, currentUserProvider.getUserId()));
    }

    @Operation(summary = "Update an existing product")
    @PutMapping("/{id}")
    public ResponseEntity<Product> update(@PathVariable String id, @Valid @RequestBody Product product) {
        return ResponseEntity.ok(productService.update(id, product, currentUserProvider.getUserId(), currentUserProvider.isAdmin()));
    }

    @Operation(summary = "Delete a product")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        productService.delete(id, currentUserProvider.getUserId(), currentUserProvider.isAdmin());
        return ResponseEntity.noContent().build();
    }
}
