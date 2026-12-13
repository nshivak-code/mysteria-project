package com.mysteria.service;

import com.mysteria.entity.DiscoveryArticle;
import com.mysteria.entity.DiscoveryCategory;
import com.mysteria.entity.DiscoveryStatus;

import java.util.List;

public interface DiscoveryService {

    DiscoveryArticle createDiscovery(
            DiscoveryArticle article);

    List<DiscoveryArticle> getAllDiscoveries();

    DiscoveryArticle getDiscoveryById(Long id);

    List<DiscoveryArticle> getByCategory(
            DiscoveryCategory category);

    DiscoveryArticle updateDiscovery(
            Long id,
            DiscoveryArticle article);

    void deleteDiscovery(Long id);

    DiscoveryArticle getRandomDiscovery();

    List<DiscoveryArticle>
    search(String keyword);

    List<DiscoveryArticle>
    getByStatus(
            DiscoveryStatus status);
}