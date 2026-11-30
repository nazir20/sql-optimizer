package com.nazir20.sql_optimizer.dto.response;

import lombok.Data;

import java.util.List;

@Data
public class OptimizationResponse {

    private String optimizedQuery;

    private String summary;

    private List<SqlIssueDTO> issues;

    private List<String> explanations;

    private List<IndexSuggestionDTO> indexSuggestions;

    private List<String> warnings;
}
