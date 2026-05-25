package com.harsh.SpringEcom.constants;

public class AppConstants {
    
    // API Endpoints
    public static final String API_BASE_PATH = "/api";
    public static final String AUTH_ENDPOINT = "/auth";
    public static final String PRODUCTS_ENDPOINT = "/products";
    public static final String ORDERS_ENDPOINT = "/orders";
    public static final String PUBLIC_ENDPOINT = "/public";

    // HTTP Status Messages
    public static final String SUCCESS = "Success";
    public static final String ERROR = "Error";
    public static final String INVALID_CREDENTIALS = "Invalid username or password";
    public static final String USER_NOT_FOUND = "User not found";
    public static final String USER_ALREADY_EXISTS = "User already exists";
    public static final String UNAUTHORIZED = "Unauthorized";
    public static final String FORBIDDEN = "Forbidden";
    public static final String NOT_FOUND = "Resource not found";
    public static final String INTERNAL_SERVER_ERROR = "Internal server error";

    // JWT Claims
    public static final String JWT_CLAIM_USER_ID = "userId";
    public static final String JWT_CLAIM_USERNAME = "username";
    public static final String JWT_CLAIM_ROLES = "roles";

    // Validation Messages
    public static final String EMAIL_REQUIRED = "Email is required";
    public static final String PASSWORD_REQUIRED = "Password is required";
    public static final String USERNAME_REQUIRED = "Username is required";
    public static final String INVALID_EMAIL = "Email should be valid";
    public static final String PASSWORD_MIN_LENGTH = "Password should be at least 6 characters";

    // Role Names
    public static final String ROLE_ADMIN = "ADMIN";
    public static final String ROLE_USER = "USER";

    // Pagination
    public static final int PAGE_SIZE = 20;
    public static final int DEFAULT_PAGE = 0;

    // Cache
    public static final String CACHE_PRODUCTS = "products";
    public static final String CACHE_USERS = "users";

    // Date Format
    public static final String DATE_FORMAT = "yyyy-MM-dd HH:mm:ss";

    private AppConstants() {
        // Private constructor to prevent instantiation
    }
}

