package com.sgpb.api.services;

import com.sgpb.api.models.*;
import com.sgpb.api.repositories.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {

    @Mock private OrderRepository orderRepository;
    @Mock private OrderItemRepository orderItemRepository;
    @Mock private ProductRepository productRepository;
    @Mock private EventRepository eventRepository;
    @Mock private UserRepository userRepository;
    @Mock private PaymentRepository paymentRepository;
    @Mock private OrderStatusHistoryRepository historyRepository;
    @Mock private PickupValidationRepository pickupValidationRepository;
    @Mock private PickupReceiptRepository pickupReceiptRepository;

    @InjectMocks
    private OrderService orderService;

    private Event event;
    private User buyer;
    private User volunteer;
    private Product product;

    @BeforeEach
    void setUp() {
        event = new Event();
        event.setId(1L);

        Role buyerRole = new Role();
        buyerRole.setName("BUYER");
        buyer = new User();
        buyer.setId(4L);
        buyer.setRole(buyerRole);

        Role volunteerRole = new Role();
        volunteerRole.setName("VOLUNTEER");
        volunteer = new User();
        volunteer.setId(2L);
        volunteer.setRole(volunteerRole);

        product = new Product();
        product.setId(1L);
        product.setName("Paella de frutos do mar (individual)");
        product.setPrice(new BigDecimal("50.00"));
        product.setStockLimit(10);
        product.setIsActive(true);
    }

    @Test
    void createOrderShouldReserveStockAndCalculateTotalWithDonation() {
        when(eventRepository.findById(1L)).thenReturn(Optional.of(event));
        when(userRepository.findById(4L)).thenReturn(Optional.of(buyer));
        when(productRepository.findById(1L)).thenReturn(Optional.of(product));
        when(orderRepository.save(any(Order.class))).thenAnswer(inv -> inv.getArgument(0));

        Order order = orderService.createOrder(
                1L, 4L, "APP", new BigDecimal("5.00"),
                List.of(new OrderService.OrderItemInput(1L, 2))
        );

        assertEquals("PENDING", order.getStatus());
        assertEquals(new BigDecimal("105.00"), order.getTotalAmount());
        assertEquals(8, product.getStockLimit());
        assertNotNull(order.getPixCopyPaste());
    }

    @Test
    void createOrderShouldFailWhenStockIsInsufficient() {
        when(eventRepository.findById(1L)).thenReturn(Optional.of(event));
        when(userRepository.findById(4L)).thenReturn(Optional.of(buyer));
        when(productRepository.findById(1L)).thenReturn(Optional.of(product));
        when(orderRepository.save(any(Order.class))).thenAnswer(inv -> inv.getArgument(0));

        RuntimeException ex = assertThrows(RuntimeException.class, () ->
                orderService.createOrder(1L, 4L, "APP", BigDecimal.ZERO,
                        List.of(new OrderService.OrderItemInput(1L, 15)))
        );

        assertTrue(ex.getMessage().contains("Insufficient stock"));
    }

    @Test
    void confirmPaymentShouldBeIdempotentByExternalId() {
        Payment existing = new Payment();
        existing.setExternalId("PIX-123");
        existing.setStatus("CONFIRMED");

        when(paymentRepository.findByExternalId("PIX-123")).thenReturn(Optional.of(existing));

        Payment result = orderService.confirmPayment(1L, "PIX-123", "PIX", "PIX_BANCO");

        assertSame(existing, result);
        verify(orderRepository, never()).save(any());
    }

    @Test
    void validatePickupShouldBlockDuplicatePickup() {
        Order order = new Order();
        order.setId(10L);
        order.setOrderNumber("PAEL-ABC123");
        order.setStatus("PAID");

        when(orderRepository.findByOrderNumber("PAEL-ABC123")).thenReturn(Optional.of(order));
        when(pickupValidationRepository.findByOrderId(10L)).thenReturn(Optional.of(new PickupValidation()));

        RuntimeException ex = assertThrows(RuntimeException.class, () ->
                orderService.validatePickup("PAEL-ABC123", 2L, "QR_CODE")
        );

        assertTrue(ex.getMessage().contains("already been picked up"));
    }

    @Test
    void expirePendingOrdersShouldRestoreStockAndMarkExpired() {
        Order expired = new Order();
        expired.setId(99L);
        expired.setOrderNumber("PAEL-EXP001");
        expired.setStatus("PENDING");
        expired.setExpiresAt(LocalDateTime.now().minusMinutes(20));

        OrderItem item = new OrderItem();
        item.setProduct(product);
        item.setQuantity(3);

        when(orderRepository.findByStatusAndExpiresAtBefore(eq("PENDING"), any(LocalDateTime.class)))
                .thenReturn(List.of(expired));
        when(orderItemRepository.findByOrderId(99L)).thenReturn(List.of(item));

        orderService.expirePendingOrders();

        assertEquals("EXPIRED", expired.getStatus());
        assertEquals(13, product.getStockLimit());
        verify(productRepository).save(product);
    }
}
