package com.sgpb.api.repositories;

import com.sgpb.api.models.Batch;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BatchRepository extends JpaRepository<Batch, Long> {
    List<Batch> findByEventId(Long eventId);
}