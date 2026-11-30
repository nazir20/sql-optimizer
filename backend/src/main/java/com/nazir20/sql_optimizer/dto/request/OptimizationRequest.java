package com.nazir20.sql_optimizer.dto.request;

import com.nazir20.sql_optimizer.enums.DatabaseType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class OptimizationRequest {

    @NotBlank(message = "SQL query cannot be empty")
    private String query;

    @NotNull(message = "Database type is required")
    private DatabaseType databaseType;

    private String schema;

    private String executionPlan;
}
