package com.returnly.service;

import com.returnly.exception.ApiException;
import com.returnly.exception.ResourceNotFoundException;
import com.returnly.model.Product;
import com.returnly.model.ReturnRequest;
import com.returnly.model.ReturnStatus;
import com.returnly.repository.ProductRepository;
import com.returnly.repository.ReturnRequestRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class ReturnRequestService {

    private final ReturnRequestRepository returnRequestRepository;
    private final ProductRepository productRepository;

    public ReturnRequestService(ReturnRequestRepository returnRequestRepository, ProductRepository productRepository) {
        this.returnRequestRepository = returnRequestRepository;
        this.productRepository = productRepository;
    }

    public Page<ReturnRequest> list(String userId, boolean isAdmin, String status, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "requestDate"));

        if (status != null && !status.isBlank()) {
            ReturnStatus parsedStatus = ReturnStatus.valueOf(status.toUpperCase());
            if (isAdmin) {
                return returnRequestRepository.findByStatus(parsedStatus, pageable);
            }
            return returnRequestRepository.findByUserIdAndStatus(userId, parsedStatus, pageable);
        }

        if (isAdmin) {
            return returnRequestRepository.findAll(pageable);
        }
        return returnRequestRepository.findByUserId(userId, pageable);
    }

    public ReturnRequest getById(String id, String userId, boolean isAdmin) {
        ReturnRequest request = returnRequestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Return request not found with id: " + id));
        ensureOwnership(request, userId, isAdmin);
        return request;
    }

    public ReturnRequest create(ReturnRequest request, String userId) {
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + request.getProductId()));

        if (!product.getUserId().equals(userId)) {
            throw new ApiException("You can only raise a return request for your own products", HttpStatus.FORBIDDEN);
        }

        request.setId(null);
        request.setUserId(userId);
        request.setStatus(ReturnStatus.PENDING);
        request.setAdminComment(null);
        request.setResolvedDate(null);
        request.setRequestDate(LocalDateTime.now());

        return returnRequestRepository.save(request);
    }

    public ReturnRequest updateStatus(String id, ReturnStatus status, String adminComment) {
        ReturnRequest existing = returnRequestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Return request not found with id: " + id));

        existing.setStatus(status);
        existing.setAdminComment(adminComment);
        if (status == ReturnStatus.APPROVED || status == ReturnStatus.REJECTED || status == ReturnStatus.COMPLETED) {
            existing.setResolvedDate(LocalDateTime.now());
        }

        return returnRequestRepository.save(existing);
    }

    public void delete(String id, String userId, boolean isAdmin) {
        ReturnRequest existing = getById(id, userId, isAdmin);
        if (existing.getStatus() != ReturnStatus.PENDING && !isAdmin) {
            throw new ApiException("Only pending requests can be cancelled", HttpStatus.BAD_REQUEST);
        }
        returnRequestRepository.delete(existing);
    }

    private void ensureOwnership(ReturnRequest request, String userId, boolean isAdmin) {
        if (!isAdmin && !request.getUserId().equals(userId)) {
            throw new ResourceNotFoundException("Return request not found with id: " + request.getId());
        }
    }
}
