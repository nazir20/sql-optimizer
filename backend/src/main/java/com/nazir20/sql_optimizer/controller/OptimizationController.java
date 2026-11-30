package com.nazir20.sql_optimizer.controller;

import com.nazir20.sql_optimizer.dto.request.OptimizationRequest;
import com.nazir20.sql_optimizer.dto.response.OptimizationResponse;
import com.nazir20.sql_optimizer.service.OptimizationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/optimizer")
@RequiredArgsConstructor
@CrossOrigin
public class OptimizationController {

    private final OptimizationService optimizationService;

    @PostMapping("/optimize")
    public ResponseEntity<OptimizationResponse> optimize(@Valid @RequestBody OptimizationRequest request) {
        OptimizationResponse response = optimizationService.optimize(request);
        return ResponseEntity.ok(response);
    }
}
