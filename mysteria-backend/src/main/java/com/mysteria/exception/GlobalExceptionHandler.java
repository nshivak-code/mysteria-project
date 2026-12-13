package com.mysteria.exception;

import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(
            DiscoveryNotFoundException.class)
    public ResponseEntity<ErrorResponse>
    handleNotFound(
            DiscoveryNotFoundException ex) {

        ErrorResponse response =
                ErrorResponse.builder()
                        .timestamp(
                                LocalDateTime.now())
                        .status(404)
                        .message(
                                ex.getMessage())
                        .build();

        return new ResponseEntity<>(
                response,
                HttpStatus.NOT_FOUND);
    }
}