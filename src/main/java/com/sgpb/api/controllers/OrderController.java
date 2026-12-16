package com.sgpb.api.controllers;

import com.sgpb.api.models.Order;
import com.sgpb.api.models.OrderItem;
import com.sgpb.api.models.OrderStatusHistory;
import com.sgpb.api.models.Payment;
import com.sgpb.api.models.PickupReceipt;
import com.sgpb.api.models.PickupValidation;
import com.sgpb.api.repositories.OrderItemRepository;
import com.sgpb.api.repositories.OrderRepository;
import com.sgpb.api.repositories.OrderStatusHistoryRepository;
import com.sgpb.api.repositories.PickupValidationRepository;
import com.sgpb.api.services.OrderService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;
    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final PickupValidationRepository pickupValidationRepository;
    private final OrderStatusHistoryRepository historyRepository;

    public OrderController(
            OrderService orderService,
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            PickupValidationRepository pickupValidationRepository,
            OrderStatusHistoryRepository historyRepository
    ) {
        this.orderService = orderService;
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.pickupValidationRepository = pickupValidationRepository;
        this.historyRepository = historyRepository;
    }

    public record CreateOrderRequest(
            Long eventId,
            Long userId,
            String origin,
            BigDecimal donationAmount,
            List<OrderService.OrderItemInput> items
    ) {}

    public record PaymentWebhookRequest(String externalId, String method, String provider) {}

    public record PickupRequest(String orderNumber, Long volunteerUserId, String validationMethod) {}

    public record AdminOrderActionRequest(Long adminUserId, String justification) {}

    @GetMapping
    public List<Order> listAllOrders(@RequestParam(required = false) Long userId) {
        if (userId != null) {
            return orderRepository.findByUserId(userId);
        }
        return orderRepository.findAll();
    }

    @GetMapping("/{orderId}/items")
    public List<OrderItem> listOrderItems(@PathVariable Long orderId) {
        return orderItemRepository.findByOrderId(orderId);
    }

    // Trilha de auditoria das mudanças de status do pedido
    @GetMapping("/{orderId}/history")
    public List<OrderStatusHistory> getOrderHistory(@PathVariable Long orderId) {
        return historyRepository.findByOrderIdOrderByChangedAtDesc(orderId);
    }

    // Consulta completa por número do pedido para o Check-in (antes de confirmar entrega)
    @GetMapping("/by-number/{orderNumber}")
    public ResponseEntity<?> getOrderByNumber(@PathVariable String orderNumber) {
        String cleanCode = orderNumber.trim().replace("#", "").toUpperCase();
        Optional<Order> orderOpt = orderRepository.findByOrderNumber(cleanCode);

        if (orderOpt.isEmpty()) {
            return ResponseEntity.status(404).body(Map.of("error", "Pedido não encontrado: " + cleanCode));
        }

        Order order = orderOpt.get();
        List<OrderItem> items = orderItemRepository.findByOrderId(order.getId());
        Optional<PickupValidation> validationOpt = pickupValidationRepository.findByOrderId(order.getId());

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("order", order);
        response.put("items", items);
        response.put("alreadyPickedUp", validationOpt.isPresent());
        response.put("pickupValidation", validationOpt.orElse(null));

        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<?> createOrder(@RequestBody CreateOrderRequest request) {
        try {
            Order order = orderService.createOrder(
                    request.eventId(),
                    request.userId(),
                    request.origin(),
                    request.donationAmount(),
                    request.items()
            );
            return ResponseEntity.ok(order);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/{orderId}/pay")
    public ResponseEntity<?> confirmPayment(@PathVariable Long orderId, @RequestBody PaymentWebhookRequest request) {
        try {
            Payment payment = orderService.confirmPayment(
                    orderId,
                    request.externalId(),
                    request.method(),
                    request.provider()
            );
            return ResponseEntity.ok(payment);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // Rota Voluntário/Admin: Validar retirada por QR Code ou código
    @PostMapping("/pickup")
    public ResponseEntity<?> validatePickup(@RequestBody PickupRequest request) {
        try {
            PickupReceipt receipt = orderService.validatePickup(
                    request.orderNumber(),
                    request.volunteerUserId(),
                    request.validationMethod()
            );
            return ResponseEntity.ok(receipt);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // Rota Admin: Cancelar pedido pendente e devolver unidades ao estoque
    @PostMapping("/{orderId}/cancel")
    public ResponseEntity<?> cancelOrder(
            @PathVariable Long orderId,
            @RequestBody(required = false) AdminOrderActionRequest request
    ) {
        try {
            Long adminId = request != null ? request.adminUserId() : null;
            String justification = request != null ? request.justification() : null;
            Order order = orderService.cancelOrder(orderId, adminId, justification);
            return ResponseEntity.ok(order);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // Rota Admin: Reembolsar pedido pago com justificativa obrigatória
    @PostMapping("/{orderId}/refund")
    public ResponseEntity<?> refundOrder(
            @PathVariable Long orderId,
            @RequestBody AdminOrderActionRequest request
    ) {
        try {
            Order order = orderService.refundOrder(
                    orderId,
                    request.adminUserId(),
                    request.justification()
            );
            return ResponseEntity.ok(order);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // Painel de Indicadores (Dashboard)
    @GetMapping("/dashboard")
    public Map<String, Object> getDashboardMetrics() {
        List<Order> allOrders = orderRepository.findAll();

        long paidOrdersCount = allOrders.stream()
                .filter(o -> "PAID".equals(o.getStatus()) || "PICKED_UP".equals(o.getStatus()))
                .count();

        long pendingOrdersCount = allOrders.stream()
                .filter(o -> "PENDING".equals(o.getStatus()))
                .count();

        BigDecimal confirmedRevenue = allOrders.stream()
                .filter(o -> "PAID".equals(o.getStatus()) || "PICKED_UP".equals(o.getStatus()))
                .map(Order::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal averageTicket = paidOrdersCount > 0
                ? confirmedRevenue.divide(BigDecimal.valueOf(paidOrdersCount), 2, RoundingMode.HALF_UP)
                : BigDecimal.ZERO;

        int totalUnitsSold = allOrders.stream()
                .filter(o -> "PAID".equals(o.getStatus()) || "PICKED_UP".equals(o.getStatus()))
                .flatMap(o -> orderItemRepository.findByOrderId(o.getId()).stream())
                .mapToInt(OrderItem::getQuantity)
                .sum();

        long pickupsCompleted = pickupValidationRepository.count();
        long remainingPickups = Math.max(0, paidOrdersCount - pickupsCompleted);

        Map<String, Object> metrics = new LinkedHashMap<>();
        metrics.put("totalOrders", allOrders.size());
        metrics.put("paidOrders", paidOrdersCount);
        metrics.put("totalUnitsSold", totalUnitsSold);
        metrics.put("confirmedRevenue", confirmedRevenue);
        metrics.put("averageTicket", averageTicket);
        metrics.put("pendingOrders", pendingOrdersCount);
        metrics.put("completedPickups", pickupsCompleted);
        metrics.put("remainingPickups", remainingPickups);
        return metrics;
    }

    // Relatório consolidado para prestação de contas (Admin)
    @GetMapping("/report")
    public Map<String, Object> getAdminReport() {
        List<Order> allOrders = orderRepository.findAll();

        List<Order> paidOrders = allOrders.stream()
                .filter(o -> "PAID".equals(o.getStatus()) || "PICKED_UP".equals(o.getStatus()))
                .toList();

        long pendingOrdersCount = allOrders.stream()
                .filter(o -> "PENDING".equals(o.getStatus()))
                .count();

        BigDecimal confirmedRevenue = paidOrders.stream()
                .map(Order::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalDonations = paidOrders.stream()
                .map(o -> o.getDonationAmount() != null ? o.getDonationAmount() : BigDecimal.ZERO)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Map<String, Integer> unitsByProduct = new LinkedHashMap<>();
        int totalUnitsSold = 0;

        for (Order order : paidOrders) {
            for (OrderItem item : orderItemRepository.findByOrderId(order.getId())) {
                String productName = item.getProduct() != null ? item.getProduct().getName() : "Item Paelito";
                unitsByProduct.merge(productName, item.getQuantity(), Integer::sum);
                totalUnitsSold += item.getQuantity();
            }
        }

        long pickupsCompleted = pickupValidationRepository.count();
        long remainingPickups = Math.max(0, paidOrders.size() - pickupsCompleted);

        String generatedAt = LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm"));
        StringBuilder sb = new StringBuilder();
        sb.append("RELATÓRIO PAELITO ABADEUS (").append(generatedAt).append(")\n\n");
        sb.append(String.format("Arrecadação confirmada: R$ %.2f\n", confirmedRevenue));
        sb.append(String.format("Doações pedagógicas: R$ %.2f\n", totalDonations));
        sb.append("Pedidos pagos: ").append(paidOrders.size()).append("\n");
        sb.append("Pedidos pendentes: ").append(pendingOrdersCount).append("\n");
        sb.append("Unidades vendidas: ").append(totalUnitsSold).append("\n");
        sb.append("Retiradas concluídas: ").append(pickupsCompleted)
          .append(" | Aguardando: ").append(remainingPickups).append("\n");

        if (!unitsByProduct.isEmpty()) {
            sb.append("\nResumo por item:\n");
            unitsByProduct.forEach((name, qty) ->
                    sb.append("- ").append(name).append(": ").append(qty).append(" un\n"));
        }

        Map<String, Object> report = new LinkedHashMap<>();
        report.put("generatedAt", generatedAt);
        report.put("confirmedRevenue", confirmedRevenue);
        report.put("totalDonations", totalDonations);
        report.put("paidOrders", paidOrders.size());
        report.put("pendingOrders", pendingOrdersCount);
        report.put("totalUnitsSold", totalUnitsSold);
        report.put("completedPickups", pickupsCompleted);
        report.put("remainingPickups", remainingPickups);
        report.put("unitsByProduct", unitsByProduct);
        report.put("reportText", sb.toString());
        return report;
    }

    // Exportação CSV para prestação de contas (Excel PT-BR com BOM UTF-8 e separador ';')
    @GetMapping(value = "/report.csv", produces = "text/csv; charset=UTF-8")
    public ResponseEntity<byte[]> exportOrdersCsv() {
        List<Order> allOrders = orderRepository.findAll();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");

        StringBuilder csv = new StringBuilder();
        csv.append('\uFEFF'); // BOM UTF-8 para não quebrar acentos no Excel
        csv.append("Pedido;Data;Comprador;Telefone;Origem;Status;Itens;Doacao (R$);Total (R$)\n");

        for (Order order : allOrders) {
            String createdAt = order.getCreatedAt() != null
                    ? order.getCreatedAt().format(formatter)
                    : "";
            String buyerName = order.getUser() != null && order.getUser().getName() != null
                    ? order.getUser().getName()
                    : "";
            String buyerPhone = order.getUser() != null && order.getUser().getPhone() != null
                    ? order.getUser().getPhone()
                    : "";

            String itemsSummary = orderItemRepository.findByOrderId(order.getId()).stream()
                    .map(item -> {
                        String name = item.getProduct() != null ? item.getProduct().getName() : "Item";
                        return item.getQuantity() + "x " + name;
                    })
                    .collect(Collectors.joining(" | "));

            BigDecimal donation = order.getDonationAmount() != null ? order.getDonationAmount() : BigDecimal.ZERO;
            BigDecimal total = order.getTotalAmount() != null ? order.getTotalAmount() : BigDecimal.ZERO;

            csv.append(escapeCsv(order.getOrderNumber())).append(';')
               .append(escapeCsv(createdAt)).append(';')
               .append(escapeCsv(buyerName)).append(';')
               .append(escapeCsv(buyerPhone)).append(';')
               .append(escapeCsv(order.getOrigin())).append(';')
               .append(escapeCsv(order.getStatus())).append(';')
               .append(escapeCsv(itemsSummary)).append(';')
               .append(String.format("%.2f", donation).replace('.', ',')).append(';')
               .append(String.format("%.2f", total).replace('.', ','))
               .append('\n');
        }

        byte[] bytes = csv.toString().getBytes(StandardCharsets.UTF_8);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"relatorio-paelito-abadeus.csv\"")
                .contentType(new MediaType("text", "csv", StandardCharsets.UTF_8))
                .body(bytes);
    }

    private String escapeCsv(String value) {
        if (value == null) return "";
        String clean = value.replace("\r", " ").replace("\n", " ");
        if (clean.contains(";") || clean.contains("\"")) {
            return "\"" + clean.replace("\"", "\"\"") + "\"";
        }
        return clean;
    }
}