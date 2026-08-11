package com.returnly;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Entry point for the Returnly - Smart Warranty & Return Management System.
 * <p>
 * When packaged with the "static" resources produced by the React frontend
 * build, running this single Spring Boot application serves both the REST
 * API (under /api/**) and the compiled single-page frontend application on
 * the same port.
 */
@SpringBootApplication
public class ReturnlyApplication {

    public static void main(String[] args) {
        SpringApplication.run(ReturnlyApplication.class, args);
    }
}
