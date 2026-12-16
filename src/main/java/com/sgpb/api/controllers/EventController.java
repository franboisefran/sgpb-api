package com.sgpb.api.controllers;

import com.sgpb.api.models.Batch;
import com.sgpb.api.models.Event;
import com.sgpb.api.models.Order;
import com.sgpb.api.models.OrderItem;
import com.sgpb.api.models.Product;
import com.sgpb.api.repositories.BatchRepository;
import com.sgpb.api.repositories.EventRepository;
import com.sgpb.api.repositories.OrderItemRepository;
import com.sgpb.api.repositories.OrderRepository;
import com.sgpb.api.repositories.ProductRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@RestController
@RequestMapping("/api/events")
public class EventController {

    private final EventRepository eventRepository;
    private final ProductRepository productRepository;
    private final BatchRepository batchRepository;
    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;

    public EventController(
            EventRepository eventRepository,
            ProductRepository productRepository,
            BatchRepository batchRepository,
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository
    ) {
        this.eventRepository = eventRepository;
        this.productRepository = productRepository;
        this.batchRepository = batchRepository;
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
    }

    @GetMapping
    public List<Event> listEvents() {
        return eventRepository.findAll();
    }

    @GetMapping("/active")
    public ResponseEntity<?> getActiveEvent() {
        List<Event> events = eventRepository.findAll();
        if (events.isEmpty()) {
            return ResponseEntity.status(404).body(Map.of("error", "Nenhum evento cadastrado."));
        }

        Event active = events.stream()
                .filter(e -> "PUBLISHED".equalsIgnoreCase(e.getStatus()))
                .findFirst()
                .orElse(events.get(0));

        return ResponseEntity.ok(active);
    }

    @GetMapping("/{eventId}/progress")
    public ResponseEntity<?> getEventProgress(@PathVariable Long eventId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Evento não encontrado."));

        List<Product> products = productRepository.findByEventId(eventId);
        List<Order> paidEventOrders = orderRepository.findAll().stream()
                .filter(o -> o.getEvent() != null && eventId.equals(o.getEvent().getId()))
                .filter(o -> "PAID".equals(o.getStatus()) || "PICKED_UP".equals(o.getStatus()))
                .toList();

        int soldUnits = paidEventOrders.stream()
                .flatMap(o -> orderItemRepository.findByOrderId(o.getId()).stream())
                .mapToInt(OrderItem::getQuantity)
                .sum();

        int totalStockRemaining = products.stream()
                .filter(p -> Boolean.TRUE.equals(p.getIsActive()))
                .mapToInt(p -> p.getStockLimit() != null ? p.getStockLimit() : 0)
                .sum();

        int salesGoal = event.getSalesGoal() != null && event.getSalesGoal() > 0
                ? event.getSalesGoal()
                : (soldUnits + totalStockRemaining);

        int remainingUnits = Math.max(0, salesGoal - soldUnits);
        int progressPercent = salesGoal > 0
                ? (int) Math.min(100, Math.round((soldUnits * 100.0) / salesGoal))
                : 0;

        BigDecimal startingPrice = products.stream()
                .filter(p -> Boolean.TRUE.equals(p.getIsActive()))
                .filter(p -> "Paellas".equalsIgnoreCase(p.getCategory()))
                .map(Product::getPrice)
                .filter(Objects::nonNull)
                .min(Comparator.naturalOrder())
                .orElseGet(() -> products.stream()
                        .filter(p -> Boolean.TRUE.equals(p.getIsActive()))
                        .map(Product::getPrice)
                        .filter(Objects::nonNull)
                        .min(Comparator.naturalOrder())
                        .orElse(BigDecimal.ZERO));

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("eventId", eventId);
        response.put("salesGoal", salesGoal);
        response.put("soldUnits", soldUnits);
        response.put("remainingUnits", remainingUnits);
        response.put("progressPercent", progressPercent);
        response.put("startingPrice", startingPrice);
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public Event createEvent(@RequestBody Event event) {
        return eventRepository.save(event);
    }

    @PutMapping("/{eventId}")
    public Event updateEvent(@PathVariable Long eventId, @RequestBody Event updated) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Evento não encontrado."));

        if (updated.getTitle() != null) event.setTitle(updated.getTitle());
        if (updated.getDescription() != null) event.setDescription(updated.getDescription());
        if (updated.getEventDate() != null) event.setEventDate(updated.getEventDate());
        if (updated.getPickupStart() != null) event.setPickupStart(updated.getPickupStart());
        if (updated.getPickupEnd() != null) event.setPickupEnd(updated.getPickupEnd());
        if (updated.getLocation() != null) event.setLocation(updated.getLocation());
        if (updated.getSupportWhatsapp() != null) event.setSupportWhatsapp(updated.getSupportWhatsapp());
        if (updated.getSuggestedDonationAmount() != null) {
            event.setSuggestedDonationAmount(updated.getSuggestedDonationAmount());
        }
        if (updated.getSalesGoal() != null) event.setSalesGoal(updated.getSalesGoal());
        if (updated.getStatus() != null) event.setStatus(updated.getStatus());

        return eventRepository.save(event);
    }

    @GetMapping("/{eventId}/products")
    public List<Product> listProductsByEvent(@PathVariable Long eventId) {
        return productRepository.findByEventId(eventId);
    }

    @PostMapping("/{eventId}/products")
    public Product createProduct(@PathVariable Long eventId, @RequestBody Product product) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Evento não encontrado."));
        product.setEvent(event);
        if (product.getIsActive() == null) {
            product.setIsActive(true);
        }
        if (product.getCategory() == null || product.getCategory().isBlank()) {
            product.setCategory("Especiais");
        }
        if (product.getGroupKey() == null || product.getGroupKey().isBlank()) {
            product.setGroupKey("extra");
        }
        return productRepository.save(product);
    }

    @PutMapping("/products/{productId}")
    public Product updateProduct(@PathVariable Long productId, @RequestBody Product updated) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Produto não encontrado."));

        if (updated.getName() != null) product.setName(updated.getName());
        if (updated.getDescription() != null) product.setDescription(updated.getDescription());
        if (updated.getPrice() != null) product.setPrice(updated.getPrice());
        if (updated.getStockLimit() != null) product.setStockLimit(updated.getStockLimit());
        if (updated.getIsActive() != null) product.setIsActive(updated.getIsActive());
        if (updated.getImageUrl() != null) product.setImageUrl(updated.getImageUrl());
        if (updated.getCategory() != null) product.setCategory(updated.getCategory());
        if (updated.getGroupKey() != null) product.setGroupKey(updated.getGroupKey());
        if (updated.getWeightLabel() != null) product.setWeightLabel(updated.getWeightLabel());
        if (updated.getBadgeText() != null) product.setBadgeText(updated.getBadgeText());

        return productRepository.save(product);
    }

    @GetMapping("/{eventId}/batches")
    public List<Batch> listBatchesByEvent(@PathVariable Long eventId) {
        return batchRepository.findByEventId(eventId);
    }

    @PostMapping("/{eventId}/batches")
    public Batch createBatch(@PathVariable Long eventId, @RequestBody Batch batch) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Evento não encontrado."));
        batch.setEvent(event);
        return batchRepository.save(batch);
    }

    @PatchMapping("/products/{productId}/toggle")
    public Product toggleProductStatus(@PathVariable Long productId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Produto não encontrado."));
        boolean current = product.getIsActive() != null ? product.getIsActive() : true;
        product.setIsActive(!current);
        return productRepository.save(product);
    }
}