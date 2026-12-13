package com.mysteria.service.impl;

import com.mysteria.entity.*;
import com.mysteria.exception.DiscoveryNotFoundException;
import com.mysteria.repository.DiscoveryRepository;
import com.mysteria.service.DiscoveryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class DiscoveryServiceImpl
        implements DiscoveryService {

    private final DiscoveryRepository repository;

    private final Random random =
            new Random();

    @Override
    public DiscoveryArticle createDiscovery(
            DiscoveryArticle article) {

//        article.setCreatedDate(
//                LocalDateTime.now());

        return repository.save(article);
    }

    @Override
    public List<DiscoveryArticle>
    getAllDiscoveries() {

        return repository.findAll();
    }

    @Override
    public DiscoveryArticle
    getDiscoveryById(Long id) {

        return repository.findById(id)
                .orElseThrow(
                        () -> new DiscoveryNotFoundException(
                                "Discovery not found with id : "
                                        + id));
    }

    @Override
    public List<DiscoveryArticle>
    getByCategory(
        DiscoveryCategory category) {

        return repository.findByCategory(
                category);
    }

    @Override
    public DiscoveryArticle updateDiscovery(
            Long id,
            DiscoveryArticle article) {

        DiscoveryArticle existing =
                getDiscoveryById(id);

        existing.setTitle(
                article.getTitle());

        existing.setCategory(
                article.getCategory());

        existing.setSummary(
                article.getSummary());

        existing.setDetails(
                article.getDetails());

        existing.setStatus(
                article.getStatus());

        existing.setSource(
                article.getSource());

        existing.setImageUrl(
                article.getImageUrl());

        return repository.save(
                existing);
    }

    @Override
    public void deleteDiscovery(Long id) {

        repository.deleteById(id);
    }

    @Override
    public DiscoveryArticle
    getRandomDiscovery() {

        List<DiscoveryArticle> articles =
                repository.findAll();

        if (articles.isEmpty()) {

            new DiscoveryNotFoundException(
                            "Discovery not found with id : "
                                    + articles);
        }

        int index =
                random.nextInt(
                        articles.size());

        return articles.get(index);
    }

    @Override
    public List<DiscoveryArticle>
    search(String keyword) {

        return repository
                .findByTitleContainingIgnoreCase(
                        keyword);
    }

    @Override
    public List<DiscoveryArticle>
    getByStatus(
            DiscoveryStatus status){
        return repository.findByStatus(status);
    }
}