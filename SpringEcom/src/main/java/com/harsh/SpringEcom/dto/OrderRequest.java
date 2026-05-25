package com.harsh.SpringEcom.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

public record OrderRequest(
        @NotBlank(message = "Customer name required")
        String customerName,
        @Email(message = "Invalid email")
        @NotBlank(message = "Email required")
        String email,
        @NotEmpty(message = "Items cannot be empty")
        @Valid
        List<OrderItemRequest> items
) {
}
