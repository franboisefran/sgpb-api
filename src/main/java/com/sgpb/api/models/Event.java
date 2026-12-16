package com.sgpb.api.models;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@EqualsAndHashCode(callSuper = true)
@Entity
@Table(name = "events")
public class Event extends Auditable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "event_date", nullable = false)
    private LocalDate eventDate;

    @Column(name = "pickup_start")
    private LocalDateTime pickupStart;

    @Column(name = "pickup_end")
    private LocalDateTime pickupEnd;

    private String location;

    @Column(name = "support_whatsapp", length = 30)
    private String supportWhatsapp;

    @Column(name = "suggested_donation_amount", precision = 10, scale = 2)
    private BigDecimal suggestedDonationAmount;

    @Column(name = "sales_goal")
    private Integer salesGoal;

    @Column(nullable = false)
    private String status; // DRAFT, PUBLISHED, CLOSED
}