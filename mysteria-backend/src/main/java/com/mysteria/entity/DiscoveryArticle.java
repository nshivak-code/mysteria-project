package com.mysteria.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "discoveries")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DiscoveryArticle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Enumerated(EnumType.STRING)
    private DiscoveryCategory category;

    @Column(length = 1000)
    private String summary;

    @Column(length = 5000)
    private String details;

    @Enumerated(EnumType.STRING)
    private DiscoveryStatus status;

    private String source;

    @Column(length = 5000)
    private String imageUrl;

    @CreationTimestamp
    private LocalDateTime createdDate;
}