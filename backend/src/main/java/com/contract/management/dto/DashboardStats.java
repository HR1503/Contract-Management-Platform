package com.contract.management.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStats {
    private long active;    // CREATED, APPROVED, SENT
    private long pending;   // CREATED, APPROVED
    private long signed;    // SIGNED, LOCKED
    private long total;
}
