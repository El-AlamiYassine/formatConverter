package com.formatconverter.jsonservice.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.dataformat.xml.XmlMapper;
import org.springframework.stereotype.Service;

@Service
public class JsonConversionService {

    private final XmlMapper xmlMapper;
    private final ObjectMapper jsonMapper;

    public JsonConversionService() {
        this.xmlMapper = new XmlMapper();
        this.jsonMapper = new ObjectMapper();
    }

    public String xmlToJson(String xml) throws Exception {

        // Read XML and convert it into JsonNode
        JsonNode node = xmlMapper.readTree(xml);

        // Convert JsonNode into JSON String
        return jsonMapper
                .writerWithDefaultPrettyPrinter()
                .writeValueAsString(node);
    }
}

