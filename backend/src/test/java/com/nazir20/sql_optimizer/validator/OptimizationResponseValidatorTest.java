package com.nazir20.sql_optimizer.validator;

import com.nazir20.sql_optimizer.dto.response.OptimizationResponse;
import com.nazir20.sql_optimizer.exception.InvalidAiResponseException;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertThrows;

public class OptimizationResponseValidatorTest {

    private final OptimizationResponseValidator validator = new OptimizationResponseValidator();

    @Test
    void shouldAcceptValidResponse() {

        OptimizationResponse response = new OptimizationResponse();

        response.setOptimizedQuery("SELECT id FROM customers;");
        response.setSummary("Query optimized.");
        response.setIssues(List.of());
        response.setExplanations(List.of());
        response.setIndexSuggestions(List.of());
        response.setWarnings(List.of());

        assertDoesNotThrow(() -> validator.validate(response));
    }

    @Test
    void shouldRejectNullResponse() {

        assertThrows(
                InvalidAiResponseException.class,
                () -> validator.validate(null)
        );
    }

    @Test
    void shouldRejectMissingOptimizedQuery() {

        OptimizationResponse response = new OptimizationResponse();

        assertThrows(
                InvalidAiResponseException.class,
                () -> validator.validate(response)
        );
    }
}
