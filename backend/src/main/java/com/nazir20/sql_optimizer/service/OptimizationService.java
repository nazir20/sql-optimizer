package com.nazir20.sql_optimizer.service;

import com.nazir20.sql_optimizer.ai.AiService;
import com.nazir20.sql_optimizer.ai.prompt.OptimizationPrompt;
import com.nazir20.sql_optimizer.dto.request.OptimizationRequest;
import com.nazir20.sql_optimizer.dto.response.OptimizationResponse;
import com.nazir20.sql_optimizer.validator.OptimizationResponseValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class OptimizationService {

    private final AiService aiService;
    private final OptimizationPrompt optimizationPrompt;
    private final OptimizationResponseValidator responseValidator;

    public OptimizationResponse optimize(OptimizationRequest request) {

        String userPrompt = optimizationPrompt.buildUserPrompt(request);
        OptimizationResponse response = aiService.generateOptimizationResponse(userPrompt);
        responseValidator.validate(response);

        return response;
    }
}
