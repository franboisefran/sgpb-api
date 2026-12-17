package com.sgpb.api.config;

import com.sgpb.api.models.*;
import com.sgpb.api.repositories.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;

@Configuration
public class DataSeeder {

    @Value("${app.seed.demo-data:true}")
    private boolean seedDemoData;

    @Bean
    CommandLineRunner initDatabase(
            RoleRepository roleRepository,
            UserRepository userRepository,
            EventRepository eventRepository,
            ProductRepository productRepository,
            BatchRepository batchRepository,
            BatchProductRepository batchProductRepository,
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            PaymentRepository paymentRepository,
            PickupValidationRepository pickupValidationRepository,
            PickupReceiptRepository pickupReceiptRepository,
            PasswordEncoder passwordEncoder
    ) {
        return args -> {
            if (roleRepository.count() == 0) {
                System.out.println("Iniciando Seeder do banco de dados SGPB...");

                // 1. Criar os 4 Perfis Oficiais (Roles)
                Role adminRole = saveRole(roleRepository, "ADMIN", "Administrador/Organizador");
                Role buyerRole = saveRole(roleRepository, "BUYER", "Comprador/Apoiador da campanha");
                Role volunteerRole = saveRole(roleRepository, "VOLUNTEER", "Voluntário/Equipe de entrega");
                Role partnerRole = saveRole(roleRepository, "PARTNER", "Vendedor/Parceiro de divulgação");

                // 2. Criar Usuários iniciais para os 4 perfis
                saveUser(userRepository, passwordEncoder, "Administrador ABADEUS", "admin@abadeus.com.br", "48999990000", "ADM123", adminRole);
                saveUser(userRepository, passwordEncoder, "Voluntário Fila Drive-Thru", "voluntario@abadeus.com.br", "48999991111", "VOL123", volunteerRole);
                saveUser(userRepository, passwordEncoder, "Parceiro Ponto de Venda", "parceiro@abadeus.com.br", "48999992222", "PAR123", partnerRole);
                saveUser(userRepository, passwordEncoder, "Ana Clara Medeiros", "cliente@email.com", "48999999999", "123456", buyerRole);

                // 3. Criar Evento padrão
                Event event = new Event();
                event.setTitle("12ª Edição Solidária Paelito - ABADEUS");
                event.setDescription("Paella feita para compartilhar. Mais que uma paella, uma boa causa para aquecer corações!");
                event.setEventDate(LocalDate.of(2026, 11, 28));
                event.setPickupStart(LocalDateTime.of(2026, 11, 28, 11, 30));
                event.setPickupEnd(LocalDateTime.of(2026, 11, 28, 14, 30));
                event.setLocation("ABADEUS • Rua Maria Salete de Oliveira, 422 • Cristo Redentor, Criciúma/SC");
                event.setSupportWhatsapp("(48) 99123-4567");
                event.setSuggestedDonationAmount(new BigDecimal("5.00"));
                event.setSalesGoal(1200);
                event.setStatus("PUBLISHED");
                event = eventRepository.save(event);

                // 4. Criar os 17 Produtos alinhados ao App
                List<Product> products = Arrays.asList(
                        // Paellas de frutos do mar (IDs 1..3)
                        saveProduct(productRepository, event, "Paella de frutos do mar (individual)", "Camarão, lula e mexilhão (450g)", "50.00", 200, null, "Paellas", "seafood", "450g", "Mais pedido"),
                        saveProduct(productRepository, event, "Paella de frutos do mar (2 pessoas)", "Camarão, lula e mexilhão (900g)", "95.00", 120, null, "Paellas", "seafood", "900g", "Mais pedido"),
                        saveProduct(productRepository, event, "Paella de frutos do mar (4 pessoas)", "Camarão, lula e mexilhão (1,8kg)", "180.00", 80, null, "Paellas", "seafood", "1,8kg", "Mais pedido"),

                        // Paellas de carnes (IDs 4..6)
                        saveProduct(productRepository, event, "Paella de carnes (individual)", "Frango, lombo suíno e linguiça (450g)", "45.00", 200, null, "Paellas", "meat", "450g", "Tradicional"),
                        saveProduct(productRepository, event, "Paella de carnes (2 pessoas)", "Frango, lombo suíno e linguiça (900g)", "85.00", 120, null, "Paellas", "meat", "900g", "Tradicional"),
                        saveProduct(productRepository, event, "Paella de carnes (4 pessoas)", "Frango, lombo suíno e linguiça (1,8kg)", "160.00", 80, null, "Paellas", "meat", "1,8kg", "Tradicional"),

                        // Paellas veggie (IDs 7..9)
                        saveProduct(productRepository, event, "Paella veggie (individual)", "Cogumelos frescos, alcachofras e pimentões (450g)", "40.00", 100, null, "Paellas", "veggie", "450g", "Vegetariana"),
                        saveProduct(productRepository, event, "Paella veggie (2 pessoas)", "Cogumelos frescos, alcachofras e pimentões (900g)", "75.00", 60, null, "Paellas", "veggie", "900g", "Vegetariana"),
                        saveProduct(productRepository, event, "Paella veggie (4 pessoas)", "Cogumelos frescos, alcachofras e pimentões (1,8kg)", "140.00", 40, null, "Paellas", "veggie", "1,8kg", "Vegetariana"),

                        // Combos Paelito (IDs 10..12)
                        saveProduct(productRepository, event, "Combo Paelito frutos do mar", "Porção individual + 4 minichurros artesanais + refrigerante lata ou água", "65.00", 100, "https://images.unsplash.com/photo-1624371414361-e670edf4898d?w=800", "Combos", "combo", null, "+ Refri ou água grátis"),
                        saveProduct(productRepository, event, "Combo Paelito carnes", "Porção individual + 4 minichurros artesanais + refrigerante lata ou água", "60.00", 100, "https://images.unsplash.com/photo-1624371414361-e670edf4898d?w=800", "Combos", "combo", null, "+ Refri ou água grátis"),
                        saveProduct(productRepository, event, "Combo Paelito veggie", "Porção individual + 4 minichurros artesanais + refrigerante lata ou água", "55.00", 80, "https://images.unsplash.com/photo-1624371414361-e670edf4898d?w=800", "Combos", "combo", null, "+ Refri ou água grátis"),

                        // Bebidas (IDs 13..17)
                        saveProduct(productRepository, event, "Refrigerante lata (350mL)", "Coca-Cola, Pepsi ou Guaraná", "6.00", 200, "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800", "Bebidas", "drink", "350mL", "Bebida gelada"),
                        saveProduct(productRepository, event, "Refrigerante 600mL", "Coca-Cola, Pepsi ou Guaraná", "9.00", 150, null, "Bebidas", "drink", "600mL", "Bebida gelada"),
                        saveProduct(productRepository, event, "Refrigerante 2L", "Coca-Cola, Pepsi ou Guaraná", "14.00", 120, null, "Bebidas", "drink", "2L", "Bebida gelada"),
                        saveProduct(productRepository, event, "Água mineral (500mL)", "Com ou sem gás", "4.00", 200, null, "Bebidas", "drink", "500mL", "Bebida gelada"),
                        saveProduct(productRepository, event, "Suco integral (300mL)", "Uva ou laranja", "8.00", 150, "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=800", "Bebidas", "drink", "300mL", "Bebida gelada")
                );

                // 5. Criar 1º Lote e vincular todos os produtos
                Batch batch = new Batch();
                batch.setEvent(event);
                batch.setName("1º Lote Solidário");
                batch.setSaleStart(LocalDateTime.now().minusDays(1));
                batch.setSaleEnd(LocalDateTime.of(2026, 11, 27, 23, 59));
                batch.setIsActive(true);
                batch = batchRepository.save(batch);

                for (Product product : products) {
                    BatchProduct bp = new BatchProduct();
                    bp.setBatch(batch);
                    bp.setProduct(product);
                    bp.setStockLimit(product.getStockLimit());
                    bp.setBatchPrice(product.getPrice());
                    batchProductRepository.save(bp);
                }

                System.out.println("Seeder base concluído! 17 produtos e 4 perfis criados.");
            } else {
                backfillMetadataIfNeeded(eventRepository, productRepository, userRepository);
            }

            if (seedDemoData && orderRepository.count() == 0) {
                seedDemoOrders(
                        roleRepository,
                        userRepository,
                        eventRepository,
                        productRepository,
                        batchProductRepository,
                        orderRepository,
                        orderItemRepository,
                        paymentRepository,
                        pickupValidationRepository,
                        pickupReceiptRepository,
                        passwordEncoder
                );
            }
        };
    }

    private void seedDemoOrders(
            RoleRepository roleRepository,
            UserRepository userRepository,
            EventRepository eventRepository,
            ProductRepository productRepository,
            BatchProductRepository batchProductRepository,
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            PaymentRepository paymentRepository,
            PickupValidationRepository pickupValidationRepository,
            PickupReceiptRepository pickupReceiptRepository,
            PasswordEncoder passwordEncoder
    ) {
        List<Event> events = eventRepository.findAll();
        if (events.isEmpty()) return;
        Event event = events.get(0);

        Map<String, Role> rolesByName = new HashMap<>();
        for (Role r : roleRepository.findAll()) {
            rolesByName.put(r.getName(), r);
        }
        Role buyerRole = rolesByName.get("BUYER");
        if (buyerRole == null) return;

        Map<String, User> usersByEmail = new HashMap<>();
        for (User u : userRepository.findAll()) {
            usersByEmail.put(u.getEmail().toLowerCase(), u);
        }

        User anaClara = usersByEmail.get("cliente@email.com");
        User volunteer = usersByEmail.get("voluntario@abadeus.com.br");
        User admin = usersByEmail.get("admin@abadeus.com.br");
        User validator = volunteer != null ? volunteer : admin;
        if (anaClara == null) return;

        User mariana = getOrCreateBuyer(userRepository, usersByEmail, passwordEncoder, buyerRole, "Mariana Silveira", "mariana.silveira@email.com", "48999110001");
        User rafael = getOrCreateBuyer(userRepository, usersByEmail, passwordEncoder, buyerRole, "Rafael Mazzucco", "rafael.mazzucco@email.com", "48999110002");
        User camila = getOrCreateBuyer(userRepository, usersByEmail, passwordEncoder, buyerRole, "Camila Sartor", "camila.sartor@email.com", "48999110003");
        User lucas = getOrCreateBuyer(userRepository, usersByEmail, passwordEncoder, buyerRole, "Lucas Rosso", "lucas.rosso@email.com", "48999110004");
        User beatriz = getOrCreateBuyer(userRepository, usersByEmail, passwordEncoder, buyerRole, "Beatriz Colombo", "beatriz.colombo@email.com", "48999110005");
        User eduardo = getOrCreateBuyer(userRepository, usersByEmail, passwordEncoder, buyerRole, "Eduardo Dagostin", "eduardo.dagostin@email.com", "48999110006");
        User patricia = getOrCreateBuyer(userRepository, usersByEmail, passwordEncoder, buyerRole, "Patrícia Nuernberg", "patricia.nuernberg@email.com", "48999110007");
        User equipeUnesc = getOrCreateBuyer(userRepository, usersByEmail, passwordEncoder, buyerRole, "Núcleo Parceiro UNESC", "parceria.unesc@email.com", "48999110008");

        Map<String, Product> productsByName = new HashMap<>();
        for (Product p : productRepository.findAll()) {
            productsByName.put(p.getName(), p);
        }

        Map<Long, BatchProduct> batchProductsByProductId = new HashMap<>();
        for (BatchProduct bp : batchProductRepository.findAll()) {
            if (bp.getProduct() != null) {
                batchProductsByProductId.put(bp.getProduct().getId(), bp);
            }
        }

        // 3 pedidos da Ana Clara (cliente@email.com) — cobre PAID (QR Code), PENDING (Pix) e PICKED_UP (histórico)
        createSeedOrder(event, anaClara, validator, "PAEL-1001", "APP", "PAID", "PIX", new BigDecimal("5.00"),
                Map.of("Paella de frutos do mar (2 pessoas)", 1, "Refrigerante 2L", 1),
                productsByName, batchProductsByProductId, productRepository, batchProductRepository,
                orderRepository, orderItemRepository, paymentRepository, pickupValidationRepository, pickupReceiptRepository,
                null, 18);

        createSeedOrder(event, anaClara, validator, "PAEL-1002", "APP", "PENDING", "PIX", BigDecimal.ZERO,
                Map.of("Combo Paelito carnes", 2),
                productsByName, batchProductsByProductId, productRepository, batchProductRepository,
                orderRepository, orderItemRepository, paymentRepository, pickupValidationRepository, pickupReceiptRepository,
                null, 9);

        createSeedOrder(event, anaClara, validator, "PAEL-1003", "WEB", "PICKED_UP", "PIX", new BigDecimal("5.00"),
                Map.of("Paella de carnes (4 pessoas)", 1, "Suco integral (300mL)", 2),
                productsByName, batchProductsByProductId, productRepository, batchProductRepository,
                orderRepository, orderItemRepository, paymentRepository, pickupValidationRepository, pickupReceiptRepository,
                "QR_CODE", 95);

        // Pedidos de outros apoiadores e parceiros (dá volume realista à meta, relatórios e check-in)
        createSeedOrder(event, mariana, validator, "PAEL-1004", "WEB", "PICKED_UP", "PIX", new BigDecimal("10.00"),
                Map.of("Paella de frutos do mar (4 pessoas)", 2, "Refrigerante 2L", 2),
                productsByName, batchProductsByProductId, productRepository, batchProductRepository,
                orderRepository, orderItemRepository, paymentRepository, pickupValidationRepository, pickupReceiptRepository,
                "QR_CODE", 110);

        createSeedOrder(event, rafael, validator, "PAEL-1005", "APP", "PICKED_UP", "PIX", new BigDecimal("5.00"),
                Map.of("Combo Paelito frutos do mar", 3),
                productsByName, batchProductsByProductId, productRepository, batchProductRepository,
                orderRepository, orderItemRepository, paymentRepository, pickupValidationRepository, pickupReceiptRepository,
                "QR_CODE", 84);

        createSeedOrder(event, camila, validator, "PAEL-1006", "APP", "PAID", "PIX", new BigDecimal("5.00"),
                Map.of("Paella veggie (2 pessoas)", 2, "Água mineral (500mL)", 2),
                productsByName, batchProductsByProductId, productRepository, batchProductRepository,
                orderRepository, orderItemRepository, paymentRepository, pickupValidationRepository, pickupReceiptRepository,
                null, 52);

        createSeedOrder(event, lucas, validator, "PAEL-1007", "BALCAO", "PICKED_UP", "CARD", BigDecimal.ZERO,
                Map.of("Paella de carnes (2 pessoas)", 2, "Refrigerante lata (350mL)", 4),
                productsByName, batchProductsByProductId, productRepository, batchProductRepository,
                orderRepository, orderItemRepository, paymentRepository, pickupValidationRepository, pickupReceiptRepository,
                "MANUAL_CODE", 71);

        createSeedOrder(event, beatriz, validator, "PAEL-1008", "WEB", "PAID", "PIX", new BigDecimal("5.00"),
                Map.of("Combo Paelito veggie", 3, "Suco integral (300mL)", 2),
                productsByName, batchProductsByProductId, productRepository, batchProductRepository,
                orderRepository, orderItemRepository, paymentRepository, pickupValidationRepository, pickupReceiptRepository,
                null, 34);

        createSeedOrder(event, eduardo, validator, "PAEL-1009", "APP", "PENDING", "PIX", BigDecimal.ZERO,
                Map.of("Paella de frutos do mar (individual)", 3),
                productsByName, batchProductsByProductId, productRepository, batchProductRepository,
                orderRepository, orderItemRepository, paymentRepository, pickupValidationRepository, pickupReceiptRepository,
                null, 21);

        createSeedOrder(event, patricia, validator, "PAEL-1010", "BALCAO", "PICKED_UP", "CASH", new BigDecimal("5.00"),
                Map.of("Paella de carnes (4 pessoas)", 2),
                productsByName, batchProductsByProductId, productRepository, batchProductRepository,
                orderRepository, orderItemRepository, paymentRepository, pickupValidationRepository, pickupReceiptRepository,
                "MANUAL_CODE", 60);

        createSeedOrder(event, equipeUnesc, validator, "PAEL-1011", "PARTNER", "PAID", "PIX", new BigDecimal("50.00"),
                Map.of("Paella de frutos do mar (individual)", 25, "Paella de carnes (individual)", 20, "Paella veggie (individual)", 10),
                productsByName, batchProductsByProductId, productRepository, batchProductRepository,
                orderRepository, orderItemRepository, paymentRepository, pickupValidationRepository, pickupReceiptRepository,
                null, 45);

        createSeedOrder(event, equipeUnesc, validator, "PAEL-1012", "PARTNER", "PICKED_UP", "PIX", new BigDecimal("25.00"),
                Map.of("Combo Paelito frutos do mar", 15, "Combo Paelito carnes", 15),
                productsByName, batchProductsByProductId, productRepository, batchProductRepository,
                orderRepository, orderItemRepository, paymentRepository, pickupValidationRepository, pickupReceiptRepository,
                "QR_CODE", 125);

        System.out.println("Seeder demo concluído! 12 pedidos de demonstração criados.");
    }

    private User getOrCreateBuyer(
            UserRepository userRepository,
            Map<String, User> usersByEmail,
            PasswordEncoder passwordEncoder,
            Role buyerRole,
            String name,
            String email,
            String phone
    ) {
        User existing = usersByEmail.get(email.toLowerCase());
        if (existing != null) return existing;
        User created = saveUser(userRepository, passwordEncoder, name, email, phone, "123456", buyerRole);
        usersByEmail.put(email.toLowerCase(), created);
        return created;
    }

    private void createSeedOrder(
            Event event,
            User buyer,
            User validator,
            String orderNumber,
            String origin,
            String status,
            String paymentMethod,
            BigDecimal donationAmount,
            Map<String, Integer> itemsSpec,
            Map<String, Product> productsByName,
            Map<Long, BatchProduct> batchProductsByProductId,
            ProductRepository productRepository,
            BatchProductRepository batchProductRepository,
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            PaymentRepository paymentRepository,
            PickupValidationRepository pickupValidationRepository,
            PickupReceiptRepository pickupReceiptRepository,
            String validationMethod,
            int minutesAgo
    ) {
        BigDecimal itemsTotal = BigDecimal.ZERO;
        Map<Product, Integer> resolvedItems = new LinkedHashMap<>();

        for (Map.Entry<String, Integer> entry : itemsSpec.entrySet()) {
            Product product = productsByName.get(entry.getKey());
            if (product == null) continue;
            int qty = entry.getValue();
            BigDecimal sub = product.getPrice().multiply(BigDecimal.valueOf(qty));
            itemsTotal = itemsTotal.add(sub);
            resolvedItems.put(product, qty);
        }

        if (resolvedItems.isEmpty()) return;

        BigDecimal donation = donationAmount != null ? donationAmount : BigDecimal.ZERO;
        BigDecimal grandTotal = itemsTotal.add(donation);

        Order order = new Order();
        order.setEvent(event);
        order.setUser(buyer);
        order.setOrderNumber(orderNumber);
        order.setOrigin(origin);
        order.setStatus(status);
        order.setDonationAmount(donation);
        order.setTotalAmount(grandTotal);
        if ("PENDING".equals(status)) {
            order.setExpiresAt(LocalDateTime.now().plusMinutes(30));
            order.setPixCopyPaste("00020126580014BR.GOV.BCB.PIX0136abadeus-paelito-solidario-" + orderNumber + "5204000053039865802BR5915ABADEUS CRICIUMA6008CRICIUMA62070503***6304ABCD");
        }
        order = orderRepository.save(order);

        for (Map.Entry<Product, Integer> itemEntry : resolvedItems.entrySet()) {
            Product product = itemEntry.getKey();
            int qty = itemEntry.getValue();

            OrderItem oi = new OrderItem();
            oi.setOrder(order);
            oi.setProduct(product);
            oi.setQuantity(qty);
            oi.setUnitPrice(product.getPrice());
            oi.setSubtotal(product.getPrice().multiply(BigDecimal.valueOf(qty)));
            orderItemRepository.save(oi);

            // Abate estoque para pedidos pagos ou entregues
            if ("PAID".equals(status) || "PICKED_UP".equals(status)) {
                product.setStockLimit(Math.max(0, product.getStockLimit() - qty));
                productRepository.save(product);

                BatchProduct bp = batchProductsByProductId.get(product.getId());
                if (bp != null) {
                    bp.setStockLimit(Math.max(0, bp.getStockLimit() - qty));
                    batchProductRepository.save(bp);
                }
            }
        }

        Payment payment = new Payment();
        payment.setOrder(order);
        payment.setProvider("PIX".equals(paymentMethod) ? "PIX_ABADEUS" : "BALCAO_ABADEUS");
        payment.setExternalId("DEMO-" + orderNumber);
        payment.setMethod(paymentMethod);
        payment.setAmount(grandTotal);
        if ("PENDING".equals(status)) {
            payment.setStatus("PENDING");
        } else {
            payment.setStatus("CONFIRMED");
            payment.setConfirmedAt(LocalDateTime.now().minusMinutes(minutesAgo));
        }
        paymentRepository.save(payment);

        if ("PICKED_UP".equals(status) && validator != null) {
            PickupValidation validation = new PickupValidation();
            validation.setOrder(order);
            validation.setValidatedBy(validator);
            validation.setValidatedAt(LocalDateTime.now().minusMinutes(Math.max(5, minutesAgo - 15)));
            validation.setValidationMethod(validationMethod != null ? validationMethod : "QR_CODE");
            validation = pickupValidationRepository.save(validation);

            PickupReceipt receipt = new PickupReceipt();
            receipt.setPickupValidation(validation);
            receipt.setReceiptCode("COMP-" + orderNumber.replace("PAEL-", ""));
            receipt.setIssuedAt(validation.getValidatedAt());
            pickupReceiptRepository.save(receipt);
        }
    }

    private void backfillMetadataIfNeeded(
            EventRepository eventRepository,
            ProductRepository productRepository,
            UserRepository userRepository
    ) {
        for (User u : userRepository.findAll()) {
            if ("cliente@email.com".equalsIgnoreCase(u.getEmail()) && "Cliente".equals(u.getName())) {
                u.setName("Ana Clara Medeiros");
                userRepository.save(u);
            }
        }

        for (Event event : eventRepository.findAll()) {
            boolean changed = false;
            if (event.getSupportWhatsapp() == null) {
                event.setSupportWhatsapp("(48) 99123-4567");
                changed = true;
            }
            if (event.getSuggestedDonationAmount() == null) {
                event.setSuggestedDonationAmount(new BigDecimal("5.00"));
                changed = true;
            }
            if (event.getSalesGoal() == null) {
                event.setSalesGoal(1200);
                changed = true;
            }
            if (changed) {
                eventRepository.save(event);
            }
        }

        for (Product p : productRepository.findAll()) {
            if (p.getCategory() != null) continue;

            String lower = p.getName() != null ? p.getName().toLowerCase() : "";
            if (lower.startsWith("combo")) {
                p.setCategory("Combos");
                p.setGroupKey("combo");
                p.setBadgeText("+ Refri ou água grátis");
            } else if (lower.contains("paella")) {
                p.setCategory("Paellas");
                if (lower.contains("frutos")) {
                    p.setGroupKey("seafood");
                    p.setBadgeText("Mais pedido");
                } else if (lower.contains("carnes")) {
                    p.setGroupKey("meat");
                    p.setBadgeText("Tradicional");
                } else {
                    p.setGroupKey("veggie");
                    p.setBadgeText("Vegetariana");
                }

                if (lower.contains("individual")) p.setWeightLabel("450g");
                else if (lower.contains("2 pessoas")) p.setWeightLabel("900g");
                else if (lower.contains("4 pessoas")) p.setWeightLabel("1,8kg");
            } else if (lower.contains("refrigerante") || lower.contains("água") || lower.contains("agua") || lower.contains("suco")) {
                p.setCategory("Bebidas");
                p.setGroupKey("drink");
                p.setBadgeText("Bebida gelada");
            } else {
                p.setCategory("Especiais");
                p.setGroupKey("extra");
            }

            productRepository.save(p);
        }
    }

    private Role saveRole(RoleRepository repo, String name, String description) {
        Role role = new Role();
        role.setName(name);
        role.setDescription(description);
        return repo.save(role);
    }

    private User saveUser(
            UserRepository repo,
            PasswordEncoder passwordEncoder,
            String name,
            String email,
            String phone,
            String rawPassword,
            Role role
    ) {
        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPhone(phone);
        user.setPasswordHash(passwordEncoder.encode(rawPassword));
        user.setRole(role);
        return repo.save(user);
    }

    private Product saveProduct(
            ProductRepository repo,
            Event event,
            String name,
            String description,
            String price,
            int stockLimit,
            String imageUrl,
            String category,
            String groupKey,
            String weightLabel,
            String badgeText
    ) {
        Product p = new Product();
        p.setEvent(event);
        p.setName(name);
        p.setDescription(description);
        p.setPrice(new BigDecimal(price));
        p.setStockLimit(stockLimit);
        p.setIsActive(true);
        p.setImageUrl(imageUrl);
        p.setCategory(category);
        p.setGroupKey(groupKey);
        p.setWeightLabel(weightLabel);
        p.setBadgeText(badgeText);
        return repo.save(p);
    }
}
