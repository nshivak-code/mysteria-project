package com.mysteria.mapper;

import com.mysteria.dto.*;
import com.mysteria.entity.DiscoveryArticle;


public class DiscoveryMapper {

    public static DiscoveryArticle
    toEntity(DiscoveryRequest request) {

        DiscoveryArticle article =
                new DiscoveryArticle();

        article.setTitle(request.getTitle());
       article.setCategory(request.getCategory());
        article.setSummary(request.getSummary());
       article.setDetails(request.getDetails());
        article.setStatus(request.getStatus());
        article.setSource(request.getSource());
        article.setImageUrl(request.getImageUrl());

        return article;
    }

    public static DiscoveryResponse
    toResponse(DiscoveryArticle article) {

        return DiscoveryResponse.builder()
                .id(article.getId())
                .title(article.getTitle())
                .category(article.getCategory())
               .summary(article.getSummary())
                .details(article.getDetails())
                .status(article.getStatus())
                .source(article.getSource())
                .imageUrl(article.getImageUrl())
                .createdDate(article.getCreatedDate())
                .build();
    }
}