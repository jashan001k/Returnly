package com.returnly.config;

import com.returnly.model.*;
import com.returnly.repository.ProductRepository;
import com.returnly.repository.ReturnRequestRepository;
import com.returnly.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Ensures the application is immediately usable after a fresh start, without
 * requiring any manual database setup:
 * <ul>
 *   <li>seeds a default administrator account</li>
 *   <li>seeds a demo user account pre-populated with sample products
 *       (spanning active / expiring-soon / expired warranties) and a handful
 *       of return requests in different statuses, so the dashboard, charts,
 *       search, sort and pagination all have something to show right away</li>
 * </ul>
 *
 * Default credentials:
 * <pre>
 *   Admin: admin@returnly.dev / Admin@123
 *   Demo:  demo@returnly.dev  / Demo@123
 * </pre>
 *
 * All seeding is idempotent -- it only runs once, the first time the
 * application starts against an empty database, and never overwrites or
 * duplicates data on subsequent restarts.
 */
@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner seedAdminUser(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (!userRepository.existsByEmail("admin@returnly.dev")) {
                User admin = new User();
                admin.setName("Returnly Admin");
                admin.setEmail("admin@returnly.dev");
                admin.setPassword(passwordEncoder.encode("Admin@123"));
                admin.setRole(Role.ADMIN);
                admin.setCreatedAt(LocalDateTime.now());
                userRepository.save(admin);
            }
        };
    }

    @Bean
    public CommandLineRunner seedDemoData(UserRepository userRepository,
                                           ProductRepository productRepository,
                                           ReturnRequestRepository returnRequestRepository,
                                           PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.existsByEmail("demo@returnly.dev")) {
                // Demo data was already seeded on a previous startup -- skip.
                return;
            }

            User demo = new User();
            demo.setName("Demo User");
            demo.setEmail("demo@returnly.dev");
            demo.setPassword(passwordEncoder.encode("Demo@123"));
            demo.setRole(Role.USER);
            demo.setCreatedAt(LocalDateTime.now());
            demo = userRepository.save(demo);

            LocalDate today = LocalDate.now();
            String userId = demo.getId();

            List<Product> products = List.of(
                    product(userId, "iPhone 15 Pro", "Electronics", "Apple", 999.00,
                            today.minusMonths(6), 24, "Apple Store", "AppleCare+ included", today.minusMonths(6)),

                    product(userId, "Samsung 55\" QLED TV", "Electronics", "Samsung", 1299.00,
                            today.minusMonths(11).minusDays(10), 12, "Best Buy", "Wall-mounted in living room", today.minusMonths(5)),

                    product(userId, "Dyson V15 Vacuum", "Home Appliance", "Dyson", 749.00,
                            today.minusMonths(25), 12, "Amazon", "Motor replaced once already", today.minusMonths(4)),

                    product(userId, "IKEA Bekant Desk", "Furniture", "IKEA", 249.00,
                            today.minusMonths(3), 36, "IKEA", "Standing desk, home office", today.minusMonths(3)),

                    product(userId, "Bose QuietComfort Ultra", "Audio", "Bose", 429.00,
                            today.minusMonths(13), 12, "Bose.com", "Replaced under warranty once", today.minusMonths(2)),

                    product(userId, "Michelin Tyres (Set of 4)", "Automotive", "Michelin", 620.00,
                            today.minusDays(20), 6, "Local Tyre Shop", "Winter tyre set", today.minusDays(20)),

                    product(userId, "KitchenAid Stand Mixer", "Home Appliance", "KitchenAid", 429.00,
                            today.minusMonths(20), 24, "Williams Sonoma", "Wedding gift", today.minusMonths(1)),

                    product(userId, "Sony WH-1000XM5", "Audio", "Sony", 349.00,
                            today.minusMonths(1), 12, "Amazon", "Noise-cancelling headphones", today.minusMonths(1))
            );

            List<Product> saved = productRepository.saveAll(products);

            // Return requests referencing a few of the seeded products, covering every status.
            returnRequestRepository.saveAll(List.of(
                    returnRequest(userId, saved.get(2).getId(),
                            "Motor makes a grinding noise and lost suction after 4 months of use.",
                            "WARRANTY_CLAIM", ReturnStatus.PENDING, null, today.minusDays(2), null),

                    returnRequest(userId, saved.get(4).getId(),
                            "Left ear cup stopped producing audio intermittently.",
                            "WARRANTY_CLAIM", ReturnStatus.APPROVED,
                            "Approved for replacement under manufacturer warranty. Shipping label emailed.",
                            today.minusDays(9), today.minusDays(6)),

                    returnRequest(userId, saved.get(1).getId(),
                            "Wrong screen size ordered, would like to exchange for the 65\" model.",
                            "RETURN", ReturnStatus.REJECTED,
                            "Return window (30 days) has already elapsed for this purchase.",
                            today.minusDays(14), today.minusDays(12)),

                    returnRequest(userId, saved.get(6).getId(),
                            "Attachment hub broke after light use, requesting a replacement part.",
                            "WARRANTY_CLAIM", ReturnStatus.COMPLETED,
                            "Replacement part shipped and delivered on " + today.minusDays(3) + ".",
                            today.minusDays(20), today.minusDays(3))
            ));
        };
    }

    private Product product(String userId, String name, String category, String brand, double price,
                             LocalDate purchaseDate, int warrantyMonths, String retailer, String notes,
                             LocalDate createdAt) {
        Product p = new Product();
        p.setUserId(userId);
        p.setName(name);
        p.setCategory(category);
        p.setBrand(brand);
        p.setPrice(price);
        p.setPurchaseDate(purchaseDate);
        p.setWarrantyPeriodMonths(warrantyMonths);
        p.setRetailer(retailer);
        p.setNotes(notes);
        p.setCreatedAt(createdAt.atStartOfDay());
        return p;
    }

    private ReturnRequest returnRequest(String userId, String productId, String reason, String type,
                                         ReturnStatus status, String adminComment,
                                         LocalDate requestDate, LocalDate resolvedDate) {
        ReturnRequest r = new ReturnRequest();
        r.setUserId(userId);
        r.setProductId(productId);
        r.setReason(reason);
        r.setType(type);
        r.setStatus(status);
        r.setAdminComment(adminComment);
        r.setRequestDate(requestDate.atStartOfDay());
        r.setResolvedDate(resolvedDate == null ? null : resolvedDate.atStartOfDay());
        return r;
    }
}
