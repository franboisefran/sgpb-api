package com.sgpb.api.repositories;

import com.sgpb.api.models.BatchProduct;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BatchProductRepository extends JpaRepository<BatchProduct, Long> {
    List<BatchProduct> findByBatchId(Long batchId);
}