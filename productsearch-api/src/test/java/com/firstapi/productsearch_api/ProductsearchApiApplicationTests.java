package com.firstapi.productsearch_api;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.containsString;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ProductsearchApiApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void healthEndpointResponds() throws Exception {
        mockMvc.perform(get("/health"))
                .andExpect(status().isOk())
                .andExpect(content().string("OK"));
    }

    @Test
    void homePageLinksToFoodSearch() throws Exception {
        mockMvc.perform(get("/index.html"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("/fooditem/search.html")));
    }

    @Test
    void foodSearchPageIsServed() throws Exception {
        mockMvc.perform(get("/fooditem/search.html"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("/fooditem/food-search.js")));
    }

    @Test
    void searchReturnsSeededItem() throws Exception {
        mockMvc.perform(get("/api/fooditem/search").param("query", "idly"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Idly"))
                .andExpect(jsonPath("$[0].imageUrl").value("/images/idly.jpg"));
    }

    @Test
    void blankSearchReturnsNoItems() throws Exception {
        mockMvc.perform(get("/api/fooditem/search"))
                .andExpect(status().isOk())
                .andExpect(content().json("[]"));
    }
}
