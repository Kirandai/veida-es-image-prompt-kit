---
name: veida-es-image-prompt-kit
description: Generador de imágenes IA gratis e ilimitado: entra con Google y crea imágenes y edita tus propias fotos con Veida AI Image v1, sin límite y sin tarjeta. Skill en español para compilar y validar prompts de edición de fotos en 4 capas y configurar MCP.
---

# Veida AI — Skill de Prompts en 4 Capas en Español

Generador de imágenes IA gratis e ilimitado: entra con Google y crea imágenes y edita tus propias fotos con Veida AI Image v1, sin límite y sin tarjeta. Usa esta guía al redactar prompts estructurados para [Veida AI generador de imágenes IA](https://veida.ai/es) y [Veida AI](https://veida.ai/).

## Flujo de trabajo en 4 capas

1. **Invariantes**: conservar rostro, gafas, peinado, etiquetas o geometría de la foto original.
2. **Escena y vestuario**: concretar fondo, materiales y cambios de prenda.
3. **Iluminación y óptica**: indicar ángulo de luz, temperatura de color y lente (50 mm / 85 mm).
4. **Calidad**: piel natural, bordes nítidos, manos correctas, sin texto no deseado.

## Conexión MCP (Streamable HTTP)

```json
{
  "mcpServers": {
    "veida-ai": {
      "url": "https://veida.ai/api/mcp"
    }
  }
}
```

## Rutas oficiales

- Portal en español: [Veida AI generador de imágenes IA](https://veida.ai/es)
- Sitio principal: [Veida AI](https://veida.ai/)
- Editor de fotos IA: https://veida.ai/es/image/free-ai-photo-editor
- Planes y precios: https://veida.ai/es/pricing
- Endpoint MCP remoto: https://veida.ai/api/mcp
