package com.returnly.repository;

import com.returnly.model.ReturnRequest;
import com.returnly.model.ReturnStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface ReturnRequestRepository extends MongoRepository<ReturnRequest, String> {

    Page<ReturnRequest> findByUserId(String userId, Pageable pageable);

    Page<ReturnRequest> findByStatus(ReturnStatus status, Pageable pageable);

    Page<ReturnRequest> findByUserIdAndStatus(String userId, ReturnStatus status, Pageable pageable);

    List<ReturnRequest> findByProductId(String productId);

    long countByStatus(ReturnStatus status);

    long countByUserId(String userId);
}
