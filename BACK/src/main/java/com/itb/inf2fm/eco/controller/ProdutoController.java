package com.itb.inf2fm.eco.controller;

import com.itb.inf2fm.eco.entity.Produto;
import org.springframework.web.bind.annotation.*;
import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:5173")
public class ProdutoController {
    
    @GetMapping
    public List<Produto> listarProdutos() {
        return Arrays.asList(
            new Produto(1L, "Shampoo Natural", "Shampoo 100% natural para todos os tipos de cabelo", 29.90, "/img/shampoo.jpg", "Cabelo"),
            new Produto(2L, "Sabonete Artesanal", "Sabonete artesanal com óleos essenciais", 15.90, "/img/sabonete.jpg", "Corpo"),
            new Produto(3L, "Creme Hidratante", "Creme hidratante natural para pele seca", 35.90, "/img/creme.jpg", "Rosto"),
            new Produto(4L, "Protetor Solar", "Protetor solar natural FPS 60", 45.90, "/img/solar.jpg", "Rosto"),
            new Produto(5L, "Desodorante Natural", "Desodorante sem alumínio", 22.90, "/img/desodorante.jpg", "Corpo"),
            new Produto(6L, "Óleo de Coco", "Óleo de coco puro para cabelo e pele", 28.90, "/img/coco.jpg", "Multiuso"),
            new Produto(7L, "Máscara Facial", "Máscara facial purificante", 32.90, "/img/mascara.jpg", "Rosto"),
            new Produto(8L, "Batom Natural", "Batom com ingredientes naturais", 25.90, "/img/batom.jpg", "Maquiagem")
        );
    }
}