package com.sgpb.api.models;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import java.math.BigDecimal;

@Data
@EqualsAndHashCode(callSuper = true)
@Entity
@Table(name = "products")
public class Product extends Auditable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "event_id", nullable = false)
    private Event event;

    @Column(nullable = false)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @Column(name = "stock_limit", nullable = false)
    private Integer stockLimit;

    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    @Column(length = 500)
    private String imageUrl;

    @Column(length = 50)
    private String category; // Paellas, Combos, Bebidas, Especiais

    @Column(name = "group_key", length = 50)
    private String groupKey; // seafood, meat, veggie, combo, drink, extra

    @Column(name = "weight_label", length = 30)
    private String weightLabel; // 450g, 900g, 1,8kg

    @Column(name = "badge_text", length = 60)
    private String badgeText; // Mais pedido, Tradicional, etc.
}