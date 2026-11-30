package com.nazir20.sql_optimizer.validator;

import com.nazir20.sql_optimizer.dto.response.OptimizationResponse;
import com.nazir20.sql_optimizer.exception.InvalidAiResponseException;
import org.springframework.stereotype.Component;

@Component
public class OptimizationResponseValidator {

    public void validate(OptimizationResponse response) {

        if (response == null) {
            throw new InvalidAiResponseException(
                    "AI returned an empty response"
            );
        }

        if (response.getOptimizedQuery() == null || response.getOptimizedQuery().isBlank()) {
            throw new InvalidAiResponseException(
                    "AI response does not contain an optimized SQL query"
            );
        }

        if (response.getSummary() == null || response.getSummary().isBlank()) {
            throw new InvalidAiResponseException(
                    "AI response does not contain a summary"
            );
        }

        if (response.getIssues() == null) {
            throw new InvalidAiResponseException(
                    "AI response is missing the issues field"
            );
        }

        if (response.getExplanations() == null) {
            throw new InvalidAiResponseException(
                    "AI response is missing the explanations field"
            );
        }

        if (response.getIndexSuggestions() == null) {
            throw new InvalidAiResponseException(
                    "AI response is missing the index suggestions field"
            );
        }

        if (response.getWarnings() == null) {
            throw new InvalidAiResponseException(
                    "AI response is missing the warnings field"
            );
        }
    }
}
