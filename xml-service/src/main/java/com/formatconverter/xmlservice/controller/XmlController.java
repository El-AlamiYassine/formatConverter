
package com.formatconverter.xmlservice.controller;

import com.formatconverter.xmlservice.service.XmlConversionService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/convert")
public class XmlController {

    private final XmlConversionService conversionService;

    public XmlController(XmlConversionService conversionService) {
        this.conversionService = conversionService;
    }

    @PostMapping("/json-to-xml")
    public String jsonToXml(@RequestBody String json) throws Exception {
        return conversionService.jsonToXml(json);
    }

    @PostMapping("/yaml-to-xml")
    public String yamlToXml(@RequestBody String yaml) throws Exception {
        return conversionService.yamlToXml(yaml);
    }
}
