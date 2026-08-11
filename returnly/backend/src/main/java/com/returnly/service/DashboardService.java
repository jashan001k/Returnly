package com.returnly.service;

import com.returnly.model.Product;
import com.returnly.model.ReturnRequest;
import com.returnly.model.ReturnStatus;
import com.returnly.repository.ProductRepository;
import com.returnly.repository.ReturnRequestRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    private final ProductRepository productRepository;
    private final ReturnRequestRepository returnRequestRepository;

    public DashboardService(ProductRepository productRepository, ReturnRequestRepository returnRequestRepository) {
        this.productRepository = productRepository;
        this.returnRequestRepository = returnRequestRepository;
    }

    public Map<String, Object> getStats(String userId, boolean isAdmin) {
        List<Product> products = isAdmin ? productRepository.findAll() : productRepository.findByUserId(userId);
        List<ReturnRequest> requests = isAdmin
                ? returnRequestRepository.findAll()
                : returnRequestRepository.findByUserId(userId, org.springframework.data.domain.Pageable.unpaged()).getContent();

        Map<String, Object> stats = new LinkedHashMap<>();

        long totalProducts = products.size();
        long activeWarranties = products.stream().filter(p -> !p.isWarrantyExpired()).count();
        long expiredWarranties = totalProducts - activeWarranties;
        long expiringSoon = products.stream()
                .filter(p -> !p.isWarrantyExpired())
                .filter(p -> p.getDaysUntilExpiry() <= 30)
                .count();

        stats.put("totalProducts", totalProducts);
        stats.put("activeWarranties", activeWarranties);
        stats.put("expiredWarranties", expiredWarranties);
        stats.put("expiringSoon", expiringSoon);

        long totalRequests = requests.size();
        long pending = requests.stream().filter(r -> r.getStatus() == ReturnStatus.PENDING).count();
        long approved = requests.stream().filter(r -> r.getStatus() == ReturnStatus.APPROVED).count();
        long rejected = requests.stream().filter(r -> r.getStatus() == ReturnStatus.REJECTED).count();
        long completed = requests.stream().filter(r -> r.getStatus() == ReturnStatus.COMPLETED).count();

        stats.put("totalReturnRequests", totalRequests);
        stats.put("pendingRequests", pending);
        stats.put("approvedRequests", approved);
        stats.put("rejectedRequests", rejected);
        stats.put("completedRequests", completed);

        // Status breakdown for pie chart
        List<Map<String, Object>> statusBreakdown = new ArrayList<>();
        statusBreakdown.add(Map.of("name", "Pending", "value", pending));
        statusBreakdown.add(Map.of("name", "Approved", "value", approved));
        statusBreakdown.add(Map.of("name", "Rejected", "value", rejected));
        statusBreakdown.add(Map.of("name", "Completed", "value", completed));
        stats.put("statusBreakdown", statusBreakdown);

        // Category breakdown for bar chart
        Map<String, Long> byCategory = products.stream()
                .collect(Collectors.groupingBy(Product::getCategory, LinkedHashMap::new, Collectors.counting()));
        List<Map<String, Object>> categoryBreakdown = byCategory.entrySet().stream()
                .map(e -> Map.<String, Object>of("name", e.getKey(), "value", e.getValue()))
                .collect(Collectors.toList());
        stats.put("categoryBreakdown", categoryBreakdown);

        // Products registered per month, last 6 months, for a trend line chart
        DateTimeFormatter monthFmt = DateTimeFormatter.ofPattern("MMM yyyy");
        LocalDate now = LocalDate.now();
        Map<String, Long> monthlyCounts = new LinkedHashMap<>();
        for (int i = 5; i >= 0; i--) {
            LocalDate month = now.minusMonths(i);
            monthlyCounts.put(month.format(monthFmt), 0L);
        }
        for (Product p : products) {
            if (p.getCreatedAt() == null) continue;
            String key = p.getCreatedAt().toLocalDate().format(monthFmt);
            if (monthlyCounts.containsKey(key)) {
                monthlyCounts.merge(key, 1L, Long::sum);
            }
        }
        List<Map<String, Object>> monthlyTrend = monthlyCounts.entrySet().stream()
                .map(e -> Map.<String, Object>of("name", e.getKey(), "value", e.getValue()))
                .collect(Collectors.toList());
        stats.put("monthlyTrend", monthlyTrend);

        return stats;
    }
}
