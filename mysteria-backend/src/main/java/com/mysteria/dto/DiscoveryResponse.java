package com.mysteria.dto;

import com.mysteria.entity.DiscoveryCategory;
import com.mysteria.entity.DiscoveryStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class DiscoveryResponse {

    private Long id;

    private String title;

    private DiscoveryCategory category;

    private String summary;

    private String details;

    private DiscoveryStatus status;

    private String source;

    private String imageUrl;

    private LocalDateTime createdDate;
}