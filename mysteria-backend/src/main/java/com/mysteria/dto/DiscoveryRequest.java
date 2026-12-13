package com.mysteria.dto;

import com.mysteria.entity.DiscoveryCategory;
import com.mysteria.entity.DiscoveryStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class DiscoveryRequest {

    @NotBlank
    private String title;

    @NotNull
    private DiscoveryCategory category;

    @NotBlank
    private String summary;

    @NotBlank
    private String details;

    @NotNull
    private DiscoveryStatus status;

    private String source;

    private String imageUrl;
}