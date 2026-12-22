
package com.formatconverter.jsonservice.controller;

import com.formatconverter.jsonservice.service.JsonConversionService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/convert")
public class JsonController {

    private final JsonConversionService conversionService;

    public JsonController(JsonConversionService conversionService) {
        this.conversionService = conversionService;
    }

    @PostMapping("/xml-to-json")
    public String xmlToJson(@RequestBody String xml) throws Exception {
        return conversionService.xmlToJson(xml);
    }
}
