package com.mysteria.controller;

import com.mysteria.entity.*;
import com.mysteria.service.DiscoveryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/discoveries")
@RequiredArgsConstructor
@CrossOrigin("*")
public class DiscoveryController {

    private final DiscoveryService service;

    @PostMapping
    public DiscoveryArticle create(
            @Valid
            @RequestBody
            DiscoveryArticle article) {

        return service.createDiscovery(
                article);
    }

    @GetMapping
    public List<DiscoveryArticle> getAll() {

        return service.getAllDiscoveries();
    }

    @GetMapping("/{id}")
    public DiscoveryArticle getById(
            @PathVariable Long id) {

        return service.getDiscoveryById(id);
    }

    @GetMapping("/category/{category}")
    public List<DiscoveryArticle>
    getByCategory(
            @PathVariable
            DiscoveryCategory category) {

        return service.getByCategory(
                category);
    }

    @GetMapping("/random")
    public DiscoveryArticle getRandom() {

        return service.getRandomDiscovery();
    }

    @PutMapping("/{id}")
    public DiscoveryArticle update(
            @PathVariable Long id,
            @Valid
            @RequestBody
            DiscoveryArticle article) {

        return service.updateDiscovery(
                id,
                article);
    }

    @DeleteMapping("/{id}")
    public void delete(
            @PathVariable Long id) {

        service.deleteDiscovery(id);
    }

    @GetMapping("/search")
    public List<DiscoveryArticle> search(
            @RequestParam String keyword) {

        return service.search(keyword);
    }

    @GetMapping("/status/{status}")
    public List<DiscoveryArticle>
    getByStatus(
            @PathVariable
            DiscoveryStatus statuss) {

        return service.getByStatus(statuss);
    }
}