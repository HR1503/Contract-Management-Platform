package com.contract.management.repository;

import com.contract.management.model.Contract;
import com.contract.management.model.ContractStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ContractRepository extends JpaRepository<Contract, UUID> {
    
    List<Contract> findByStatus(ContractStatus status);
    
    List<Contract> findByBlueprintId(UUID blueprintId);
    
    @Query("SELECT COUNT(c) FROM Contract c WHERE c.status IN ('CREATED', 'APPROVED', 'SENT')")
    long countActive();
    
    @Query("SELECT COUNT(c) FROM Contract c WHERE c.status IN ('CREATED', 'APPROVED')")
    long countPending();
    
    @Query("SELECT COUNT(c) FROM Contract c WHERE c.status IN ('SIGNED', 'LOCKED')")
    long countSigned();
    
    boolean existsByBlueprintId(UUID blueprintId);
}
