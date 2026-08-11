package com.returnly.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Ensures that client-side React Router routes (e.g. /dashboard, /products)
 * are forwarded to the compiled index.html instead of returning a 404 when
 * the user refreshes the page on a deep link. API routes are untouched
 * because they are matched first by {@code @RestController}s.
 */
@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addViewControllers(ViewControllerRegistry registry) {
        registry.addViewController("/{path:^(?!api|v3|swagger-ui|assets)[^\\.]*}")
                .setViewName("forward:/index.html");
        registry.addViewController("/{path:^(?!api|v3|swagger-ui|assets)[^\\.]*}/**")
                .setViewName("forward:/index.html");
    }
}
