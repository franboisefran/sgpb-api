package com.sgpb.api.repositories;

import com.sgpb.api.models.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByEventId(Long eventId);
}