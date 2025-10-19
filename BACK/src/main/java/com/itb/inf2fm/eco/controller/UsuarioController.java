package com.itb.inf2fm.eco.controller;

import com.itb.inf2fm.eco.entity.Usuario;
import com.itb.inf2fm.eco.service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "http://localhost:5173")
public class UsuarioController {
    
    @Autowired
    private UsuarioService usuarioService;
    
    @GetMapping("/findAll")
    public List<Usuario> listarTodos() {
        return usuarioService.listarTodos();
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Usuario> buscarPorId(@PathVariable Long id) {
        return usuarioService.buscarPorId(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping("/cadastro")
    public ResponseEntity<Map<String, Object>> cadastrar(@RequestBody Map<String, String> dados) {
        Map<String, Object> response = new HashMap<>();
        try {
            String nome = dados.get("nome");
            String email = dados.get("email");
            String senha = dados.get("senha");
            
            Usuario usuario = usuarioService.cadastrar(nome, email, senha);
            response.put("success", true);
            response.put("message", "Usuário cadastrado com sucesso");
            response.put("usuario", Map.of("id", usuario.getId(), "nome", usuario.getNome(), "email", usuario.getEmail()));
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> dados) {
        Map<String, Object> response = new HashMap<>();
        try {
            String email = dados.get("email");
            String senha = dados.get("senha");
            
            Usuario usuario = usuarioService.login(email, senha);
            response.put("success", true);
            response.put("message", "Login realizado com sucesso");
            response.put("usuario", Map.of("id", usuario.getId(), "nome", usuario.getNome(), "email", usuario.getEmail()));
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> atualizar(@PathVariable Long id, @RequestBody Usuario usuario) {
        Map<String, Object> response = new HashMap<>();
        try {
            Usuario usuarioAtualizado = usuarioService.atualizar(id, usuario);
            response.put("success", true);
            response.put("message", "Usuário atualizado com sucesso");
            response.put("usuario", Map.of("id", usuarioAtualizado.getId(), "nome", usuarioAtualizado.getNome(), "email", usuarioAtualizado.getEmail()));
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deletar(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        try {
            usuarioService.deletar(id);
            response.put("success", true);
            response.put("message", "Usuário deletado com sucesso");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
}