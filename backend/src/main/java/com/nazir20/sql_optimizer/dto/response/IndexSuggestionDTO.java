package com.nazir20.sql_optimizer.dto.response;

import lombok.Data;

import java.util.List;

@Data
public class IndexSuggestionDTO {

    private String table;

    private List<String> columns;

    private String createIndex;

    private String reason;

    private String tradeOff;
}
