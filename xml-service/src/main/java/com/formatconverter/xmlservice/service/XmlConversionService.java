
package com.formatconverter.xmlservice.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.dataformat.xml.XmlMapper;
import com.fasterxml.jackson.dataformat.yaml.YAMLMapper;
import org.springframework.stereotype.Service;

@Service
public class XmlConversionService {

    private final ObjectMapper jsonMapper;
    private final XmlMapper xmlMapper;
    private final YAMLMapper yamlMapper;

    public XmlConversionService() {
        this.jsonMapper = new ObjectMapper();
        this.xmlMapper = new XmlMapper();
        this.yamlMapper = new YAMLMapper();
    }

    // JSON -> XML
    public String jsonToXml(String json) throws Exception {

        JsonNode node = jsonMapper.readTree(json);

        return xmlMapper.writer()
                .withRootName("root")
                .writeValueAsString(node);
    }

    // YAML -> XML
    public String yamlToXml(String yaml) throws Exception {

        JsonNode node = yamlMapper.readTree(yaml);

        return xmlMapper.writer()
                .withRootName("root")
                .writeValueAsString(node);
    }
}
