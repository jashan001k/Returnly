package com.returnly.repository;

import com.returnly.model.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface ProductRepository extends MongoRepository<Product, String> {

    Page<Product> findByUserId(String userId, Pageable pageable);

    Page<Product> findByUserIdAndNameContainingIgnoreCase(String userId, String name, Pageable pageable);

    List<Product> findByUserId(String userId);

    long countByUserId(String userId);
}
