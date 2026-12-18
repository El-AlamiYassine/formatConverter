package com.formatconverter.yamlservice.controller;

import com.formatconverter.yamlservice.service.YamlConversionService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/convert")
public class YamlController {

    private final YamlConversionService conversionService;

    public YamlController(YamlConversionService conversionService) {
        this.conversionService = conversionService;
    }

    @PostMapping("/xml-to-yaml")
    public String xmlToYaml(@RequestBody String xml) throws Exception {
        return conversionService.xmlToYaml(xml);
    }
}

