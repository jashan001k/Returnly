package com.returnly.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.info.License;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;

@OpenAPIDefinition(
        info = @Info(
                title = "Returnly API",
                version = "1.0.0",
                description = "REST API for Returnly - Smart Warranty & Return Management System. " +
                        "Manage purchased products, track warranty coverage and submit / resolve return requests.",
                contact = @Contact(name = "Returnly Team", email = "support@returnly.dev"),
                license = @License(name = "MIT", url = "https://opensource.org/licenses/MIT")
        ),
        security = @SecurityRequirement(name = "bearerAuth")
)
@SecurityScheme(
        name = "bearerAuth",
        type = SecuritySchemeType.HTTP,
        scheme = "bearer",
        bearerFormat = "JWT"
)
public class OpenApiConfig {
}
