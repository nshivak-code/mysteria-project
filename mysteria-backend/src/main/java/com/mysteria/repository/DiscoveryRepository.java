package com.mysteria.repository;

import com.mysteria.entity.DiscoveryArticle;
import com.mysteria.entity.DiscoveryCategory;
import com.mysteria.entity.DiscoveryStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DiscoveryRepository
        extends JpaRepository<DiscoveryArticle, Long> {

    List<DiscoveryArticle>
        findByCategory(DiscoveryCategory category);

    List<DiscoveryArticle>
    findByTitleContainingIgnoreCase(
            String keyword);

    List<DiscoveryArticle>
    findByStatus(
            DiscoveryStatus status);
}