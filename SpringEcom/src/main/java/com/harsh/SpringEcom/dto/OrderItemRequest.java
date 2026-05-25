package com.harsh.SpringEcom.dto;

import jakarta.validation.constraints.Positive;

public record OrderItemRequest(
        @Positive(message = "Product ID must be positive")
        int productId,
        @Positive(message = "Quantity must be positive")
        int quantity
) {}
