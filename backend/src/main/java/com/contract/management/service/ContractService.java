package com.contract.management.service;

import com.contract.management.dto.*;
import com.contract.management.exception.InvalidStateTransitionException;
import com.contract.management.exception.ResourceNotFoundException;
import com.contract.management.model.*;
import com.contract.management.repository.BlueprintRepository;
import com.contract.management.repository.ContractRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ContractService {
    
    private final ContractRepository contractRepository;
    private final BlueprintRepository blueprintRepository;
    
    private static final Map<ContractStatus, Set<ContractStatus>> VALID_TRANSITIONS = Map.of(
        ContractStatus.CREATED, Set.of(ContractStatus.APPROVED, ContractStatus.REVOKED),
        ContractStatus.APPROVED, Set.of(ContractStatus.SENT, ContractStatus.REVOKED),
        ContractStatus.SENT, Set.of(ContractStatus.SIGNED, ContractStatus.REVOKED),
        ContractStatus.SIGNED, Set.of(ContractStatus.LOCKED),
        ContractStatus.LOCKED, Set.of(),
        ContractStatus.REVOKED, Set.of()
    );
    
    @Transactional
    public ContractResponse createContract(CreateContractRequest request) {
        Blueprint blueprint = blueprintRepository.findById(request.getBlueprintId())
            .orElseThrow(() -> new ResourceNotFoundException("Blueprint not found with id: " + request.getBlueprintId()));
        
        Contract contract = new Contract();
        contract.setName(request.getName());
        contract.setBlueprint(blueprint);
        contract.setStatus(ContractStatus.CREATED);
        
        if (request.getFieldValues() != null) {
            Map<UUID, BlueprintField> fieldMap = blueprint.getFields().stream()
                .collect(Collectors.toMap(BlueprintField::getId, f -> f));
            
            List<ContractFieldValue> fieldValues = request.getFieldValues().stream()
                .map(dto -> {
                    BlueprintField blueprintField = fieldMap.get(dto.getBlueprintFieldId());
                    if (blueprintField == null) {
                        throw new ResourceNotFoundException("Blueprint field not found: " + dto.getBlueprintFieldId());
                    }
                    
                    ContractFieldValue fieldValue = new ContractFieldValue();
                    fieldValue.setContract(contract);
                    fieldValue.setBlueprintField(blueprintField);
                    fieldValue.setValue(dto.getValue());
                    return fieldValue;
                })
                .collect(Collectors.toList());
            
            contract.setFieldValues(fieldValues);
        }
        
        Contract saved = contractRepository.save(contract);
        return mapToResponse(saved);
    }
    
    public List<ContractResponse> getAllContracts(ContractStatus status, UUID blueprintId) {
        List<Contract> contracts;
        
        if (status != null) {
            contracts = contractRepository.findByStatus(status);
        } else if (blueprintId != null) {
            contracts = contractRepository.findByBlueprintId(blueprintId);
        } else {
            contracts = contractRepository.findAll();
        }
        
        return contracts.stream()
            .map(this::mapToResponse)
            .collect(Collectors.toList());
    }
    
    public ContractResponse getContractById(UUID id) {
        Contract contract = contractRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Contract not found with id: " + id));
        return mapToResponse(contract);
    }
    
    @Transactional
    public ContractResponse updateContractStatus(UUID id, UpdateStatusRequest request) {
        Contract contract = contractRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Contract not found with id: " + id));
        
        ContractStatus currentStatus = contract.getStatus();
        ContractStatus newStatus = request.getStatus();
        
        if (currentStatus == ContractStatus.LOCKED) {
            throw new InvalidStateTransitionException("Cannot modify locked contract");
        }
        
        Set<ContractStatus> allowedTransitions = VALID_TRANSITIONS.get(currentStatus);
        if (!allowedTransitions.contains(newStatus)) {
            throw new InvalidStateTransitionException(
                String.format("Invalid transition from %s to %s", currentStatus, newStatus)
            );
        }
        
        contract.setStatus(newStatus);
        Contract updated = contractRepository.save(contract);
        
        return mapToResponse(updated);
    }
    
    public DashboardStats getDashboardStats() {
        long active = contractRepository.countActive();
        long pending = contractRepository.countPending();
        long signed = contractRepository.countSigned();
        long total = contractRepository.count();
        
        return new DashboardStats(active, pending, signed, total);
    }
    
    private ContractResponse mapToResponse(Contract contract) {
        List<ContractFieldValueDTO> fieldValueDTOs = contract.getFieldValues().stream()
            .map(fv -> {
                BlueprintField bf = fv.getBlueprintField();
                BlueprintFieldDTO fieldDTO = new BlueprintFieldDTO(
                    bf.getId(),
                    bf.getFieldType(),
                    bf.getLabel(),
                    bf.getPositionX(),
                    bf.getPositionY(),
                    bf.getFieldOrder()
                );
                
                ContractFieldValueDTO dto = new ContractFieldValueDTO();
                dto.setId(fv.getId());
                dto.setBlueprintFieldId(bf.getId());
                dto.setValue(fv.getValue());
                dto.setField(fieldDTO);
                return dto;
            })
            .collect(Collectors.toList());
        
        return new ContractResponse(
            contract.getId(),
            contract.getName(),
            contract.getBlueprint().getId(),
            contract.getBlueprint().getName(),
            contract.getStatus(),
            fieldValueDTOs,
            contract.getCreatedAt(),
            contract.getUpdatedAt()
        );
    }
}
