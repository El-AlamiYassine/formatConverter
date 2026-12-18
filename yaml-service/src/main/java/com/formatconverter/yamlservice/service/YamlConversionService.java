
package com.formatconverter.yamlservice.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.dataformat.xml.XmlMapper;
import com.fasterxml.jackson.dataformat.yaml.YAMLMapper;
import org.springframework.stereotype.Service;

@Service
public class YamlConversionService {

    private final XmlMapper xmlMapper;
    private final YAMLMapper yamlMapper;

    public YamlConversionService() {
        this.xmlMapper = new XmlMapper();
        this.yamlMapper = new YAMLMapper();
    }

    public String xmlToYaml(String xml) throws Exception {

        // Convert XML into JsonNode
        JsonNode node = xmlMapper.readTree(xml);

        // Convert JsonNode into YAML
        return yamlMapper
                .writeValueAsString(node);
    }
}
